import json
from datetime import timedelta
from django.db.models import Sum, F
from django.http import StreamingHttpResponse
from django.utils import timezone
from rest_framework import viewsets, status, generics, permissions
from rest_framework.decorators import api_view, permission_classes, action
from rest_framework.response import Response
from rest_framework.parsers import MultiPartParser, FormParser, JSONParser

from .models import Category, Tag, BlogPost, ContactSubmission, SiteAnalytics, KnowledgeBase, ChatSession, ChatMessage
from .serializers import (
    CategorySerializer, TagSerializer,
    BlogPostListSerializer, BlogPostDetailSerializer, BlogPostWriteSerializer,
    ContactSubmissionSerializer, SiteAnalyticsSerializer,
    DashboardStatsSerializer, UserSerializer,
    KnowledgeBaseSerializer, ChatSessionSerializer, ChatSessionListSerializer,
)


# ───────────────────── Public endpoints ─────────────────────

class PublicBlogListView(generics.ListAPIView):
    """Public blog listing – only published posts, no auth required."""
    serializer_class = BlogPostListSerializer
    permission_classes = [permissions.AllowAny]
    filterset_fields = ['category__slug', 'featured']
    search_fields = ['title', 'description', 'tags__name']
    ordering_fields = ['published_at', 'views_count']

    def get_queryset(self):
        return BlogPost.objects.filter(
            status=BlogPost.Status.PUBLISHED
        ).select_related('author', 'category').prefetch_related('tags')


class PublicBlogDetailView(generics.RetrieveAPIView):
    """Public blog detail by slug – increments view count."""
    serializer_class = BlogPostDetailSerializer
    permission_classes = [permissions.AllowAny]
    lookup_field = 'slug'

    def get_queryset(self):
        return BlogPost.objects.filter(
            status=BlogPost.Status.PUBLISHED
        ).select_related('author', 'category').prefetch_related('tags')

    def retrieve(self, request, *args, **kwargs):
        instance = self.get_object()
        BlogPost.objects.filter(pk=instance.pk).update(views_count=F('views_count') + 1)
        instance.refresh_from_db()
        serializer = self.get_serializer(instance)
        return Response(serializer.data)


class PublicCategoryListView(generics.ListAPIView):
    serializer_class = CategorySerializer
    permission_classes = [permissions.AllowAny]
    queryset = Category.objects.all()
    pagination_class = None


class PublicContactCreateView(generics.CreateAPIView):
    """Anyone can submit a contact form."""
    serializer_class = ContactSubmissionSerializer
    permission_classes = [permissions.AllowAny]


# ───────────────────── Admin endpoints ─────────────────────

class IsAdminUser(permissions.BasePermission):
    def has_permission(self, request, view):
        return request.user and request.user.is_staff


class AdminBlogViewSet(viewsets.ModelViewSet):
    """Full CRUD for blog posts (admin only)."""
    permission_classes = [IsAdminUser]
    parser_classes = [MultiPartParser, FormParser, JSONParser]
    filterset_fields = ['status', 'category', 'featured']
    search_fields = ['title', 'description']
    ordering_fields = ['published_at', 'created_at', 'views_count', 'title']

    def get_queryset(self):
        return BlogPost.objects.select_related('author', 'category').prefetch_related('tags')

    def get_serializer_class(self):
        if self.action in ('create', 'update', 'partial_update'):
            return BlogPostWriteSerializer
        if self.action == 'retrieve':
            return BlogPostDetailSerializer
        return BlogPostListSerializer

    def perform_create(self, serializer):
        serializer.save(author=self.request.user)


class AdminCategoryViewSet(viewsets.ModelViewSet):
    permission_classes = [IsAdminUser]
    serializer_class = CategorySerializer
    queryset = Category.objects.all()
    pagination_class = None


class AdminTagViewSet(viewsets.ModelViewSet):
    permission_classes = [IsAdminUser]
    serializer_class = TagSerializer
    queryset = Tag.objects.all()
    pagination_class = None


class AdminContactViewSet(viewsets.ModelViewSet):
    permission_classes = [IsAdminUser]
    serializer_class = ContactSubmissionSerializer
    queryset = ContactSubmission.objects.all()
    filterset_fields = ['is_read']

    @action(detail=True, methods=['post'])
    def mark_read(self, request, pk=None):
        obj = self.get_object()
        obj.is_read = True
        obj.save()
        return Response({'status': 'marked as read'})


@api_view(['GET'])
@permission_classes([IsAdminUser])
def dashboard_stats(request):
    """Aggregate dashboard statistics."""
    now = timezone.now()
    thirty_days_ago = now - timedelta(days=30)

    posts = BlogPost.objects.all()
    contacts = ContactSubmission.objects.all()

    data = {
        'total_posts': posts.count(),
        'published_posts': posts.filter(status='published').count(),
        'draft_posts': posts.filter(status='draft').count(),
        'total_views': posts.aggregate(total=Sum('views_count'))['total'] or 0,
        'total_contacts': contacts.count(),
        'unread_contacts': contacts.filter(is_read=False).count(),
        'total_categories': Category.objects.count(),
        'total_tags': Tag.objects.count(),
        'recent_posts': BlogPostListSerializer(
            posts.select_related('author', 'category').prefetch_related('tags')[:5],
            many=True
        ).data,
        'recent_contacts': ContactSubmissionSerializer(
            contacts[:5], many=True
        ).data,
        'analytics': SiteAnalyticsSerializer(
            SiteAnalytics.objects.filter(date__gte=thirty_days_ago.date()),
            many=True
        ).data,
    }
    return Response(data)


@api_view(['POST'])
@permission_classes([IsAdminUser])
def upload_image(request):
    """Upload a generic image and return its URL."""
    file = request.FILES.get('file')
    if not file:
        return Response({'error': 'No file provided'}, status=status.HTTP_400_BAD_REQUEST)

    from django.core.files.storage import default_storage
    path = default_storage.save(f'uploads/{file.name}', file)
    url = default_storage.url(path)
    return Response({'url': url})


@api_view(['GET'])
@permission_classes([IsAdminUser])
def me(request):
    """Return the authenticated user's profile."""
    return Response(UserSerializer(request.user).data)


# ───────────────────── Chat endpoints ─────────────────────

@api_view(['POST'])
@permission_classes([permissions.AllowAny])
def chat_message(request):
    """Public: Send a message and get a streaming SSE response."""
    from .chatbot import stream_chat_response

    message = request.data.get('message', '').strip()
    session_id = request.data.get('session_id', '')
    visitor_name = request.data.get('visitor_name', '')
    visitor_email = request.data.get('visitor_email', '')

    if not message:
        return Response({'error': 'Message is required'}, status=status.HTTP_400_BAD_REQUEST)

    # Get or create session
    session = None
    if session_id:
        try:
            session = ChatSession.objects.get(id=session_id)
        except (ChatSession.DoesNotExist, ValueError):
            pass

    if not session:
        session = ChatSession.objects.create(
            visitor_name=visitor_name,
            visitor_email=visitor_email,
            ip_address=get_client_ip(request),
            user_agent=request.META.get('HTTP_USER_AGENT', '')[:500],
        )

    # Update visitor info if provided
    if visitor_name and not session.visitor_name:
        session.visitor_name = visitor_name
    if visitor_email and not session.visitor_email:
        session.visitor_email = visitor_email
    if visitor_name or visitor_email:
        session.save(update_fields=['visitor_name', 'visitor_email'])

    # Stream response via SSE
    def event_stream():
        yield f"data: {json.dumps({'type': 'session', 'session_id': str(session.id)})}\n\n"
        for token in stream_chat_response(session, message):
            yield f"data: {json.dumps({'type': 'token', 'content': token})}\n\n"
        yield f"data: {json.dumps({'type': 'done'})}\n\n"

    response = StreamingHttpResponse(
        event_stream(),
        content_type='text/event-stream',
    )
    response['Cache-Control'] = 'no-cache'
    response['X-Accel-Buffering'] = 'no'
    return response


@api_view(['GET'])
@permission_classes([permissions.AllowAny])
def chat_history(request):
    """Public: Get chat history for a session."""
    session_id = request.query_params.get('session_id', '')
    if not session_id:
        return Response({'messages': []})
    try:
        session = ChatSession.objects.get(id=session_id)
    except (ChatSession.DoesNotExist, ValueError):
        return Response({'messages': []})

    messages = ChatMessage.objects.filter(session=session).order_by('created_at')
    data = [{'role': m.role, 'content': m.content, 'created_at': m.created_at.isoformat()} for m in messages]
    return Response({'messages': data, 'session_id': str(session.id)})


def get_client_ip(request):
    x_forwarded = request.META.get('HTTP_X_FORWARDED_FOR')
    if x_forwarded:
        return x_forwarded.split(',')[0].strip()
    return request.META.get('REMOTE_ADDR')


# ───────────────────── Admin: Knowledge Base ─────────────────────

class AdminKnowledgeBaseViewSet(viewsets.ModelViewSet):
    permission_classes = [IsAdminUser]
    serializer_class = KnowledgeBaseSerializer
    queryset = KnowledgeBase.objects.all()
    filterset_fields = ['category', 'is_active']
    search_fields = ['title', 'content']


# ───────────────────── Admin: Chat Sessions ─────────────────────

class AdminChatSessionViewSet(viewsets.ReadOnlyModelViewSet):
    permission_classes = [IsAdminUser]
    queryset = ChatSession.objects.all()
    search_fields = ['visitor_name', 'visitor_email']

    def get_serializer_class(self):
        if self.action == 'retrieve':
            return ChatSessionSerializer
        return ChatSessionListSerializer

    @action(detail=True, methods=['delete'])
    def delete_session(self, request, pk=None):
        session = self.get_object()
        session.delete()
        return Response(status=status.HTTP_204_NO_CONTENT)

    def destroy(self, request, *args, **kwargs):
        instance = self.get_object()
        instance.delete()
        return Response(status=status.HTTP_204_NO_CONTENT)
