from rest_framework import serializers
from django.contrib.auth.models import User
from .models import Category, Tag, BlogPost, ContactSubmission, SiteAnalytics, KnowledgeBase, ChatSession, ChatMessage


class UserSerializer(serializers.ModelSerializer):
    class Meta:
        model = User
        fields = ['id', 'username', 'email', 'first_name', 'last_name']


class CategorySerializer(serializers.ModelSerializer):
    post_count = serializers.SerializerMethodField()

    class Meta:
        model = Category
        fields = ['id', 'name', 'slug', 'description', 'keywords', 'post_count', 'created_at']
        read_only_fields = ['id', 'slug', 'created_at']

    def get_post_count(self, obj):
        return obj.posts.filter(status='published').count()


class TagSerializer(serializers.ModelSerializer):
    post_count = serializers.SerializerMethodField()

    class Meta:
        model = Tag
        fields = ['id', 'name', 'slug', 'post_count', 'created_at']
        read_only_fields = ['id', 'slug', 'created_at']

    def get_post_count(self, obj):
        return obj.posts.filter(status='published').count()


class BlogPostListSerializer(serializers.ModelSerializer):
    author_name = serializers.SerializerMethodField()
    category_name = serializers.SerializerMethodField()
    category_slug = serializers.SerializerMethodField()
    tags = TagSerializer(many=True, read_only=True)
    image = serializers.SerializerMethodField()

    class Meta:
        model = BlogPost
        fields = [
            'id', 'title', 'slug', 'description', 'image',
            'author', 'author_name', 'category', 'category_name', 'category_slug',
            'tags', 'status', 'featured', 'read_time', 'keywords',
            'published_at', 'created_at', 'updated_at', 'views_count',
        ]

    def get_author_name(self, obj):
        if obj.author:
            full = f'{obj.author.first_name} {obj.author.last_name}'.strip()
            return full or obj.author.username
        return 'AutoStacks Team'

    def get_category_name(self, obj):
        return obj.category.name if obj.category else None

    def get_category_slug(self, obj):
        return obj.category.slug if obj.category else None

    def get_image(self, obj):
        return obj.image_url


class BlogPostDetailSerializer(serializers.ModelSerializer):
    author_name = serializers.SerializerMethodField()
    category_name = serializers.SerializerMethodField()
    category_slug = serializers.SerializerMethodField()
    tags = TagSerializer(many=True, read_only=True)
    image = serializers.SerializerMethodField()

    class Meta:
        model = BlogPost
        fields = [
            'id', 'title', 'slug', 'description', 'content', 'image',
            'featured_image', 'featured_image_url',
            'author', 'author_name', 'category', 'category_name', 'category_slug',
            'tags', 'status', 'featured', 'read_time', 'keywords',
            'published_at', 'created_at', 'updated_at', 'views_count',
        ]

    def get_author_name(self, obj):
        if obj.author:
            full = f'{obj.author.first_name} {obj.author.last_name}'.strip()
            return full or obj.author.username
        return 'AutoStacks Team'

    def get_category_name(self, obj):
        return obj.category.name if obj.category else None

    def get_category_slug(self, obj):
        return obj.category.slug if obj.category else None

    def get_image(self, obj):
        return obj.image_url


class BlogPostWriteSerializer(serializers.ModelSerializer):
    tag_ids = serializers.ListField(
        child=serializers.UUIDField(), write_only=True, required=False
    )

    class Meta:
        model = BlogPost
        fields = [
            'id', 'title', 'slug', 'description', 'content',
            'featured_image', 'featured_image_url',
            'author', 'category', 'tag_ids',
            'status', 'featured', 'read_time', 'keywords', 'published_at',
        ]
        read_only_fields = ['id']

    def create(self, validated_data):
        tag_ids = validated_data.pop('tag_ids', [])
        post = BlogPost.objects.create(**validated_data)
        if tag_ids:
            post.tags.set(Tag.objects.filter(id__in=tag_ids))
        return post

    def update(self, instance, validated_data):
        tag_ids = validated_data.pop('tag_ids', None)
        for attr, value in validated_data.items():
            setattr(instance, attr, value)
        instance.save()
        if tag_ids is not None:
            instance.tags.set(Tag.objects.filter(id__in=tag_ids))
        return instance


class ContactSubmissionSerializer(serializers.ModelSerializer):
    class Meta:
        model = ContactSubmission
        fields = ['id', 'name', 'email', 'phone', 'company', 'subject', 'message', 'is_read', 'created_at']
        read_only_fields = ['id', 'created_at']


class SiteAnalyticsSerializer(serializers.ModelSerializer):
    class Meta:
        model = SiteAnalytics
        fields = ['date', 'visitors', 'page_views', 'new_contacts', 'blog_views']


class KnowledgeBaseSerializer(serializers.ModelSerializer):
    class Meta:
        model = KnowledgeBase
        fields = ['id', 'title', 'content', 'category', 'is_active', 'priority', 'created_at', 'updated_at']
        read_only_fields = ['id', 'created_at', 'updated_at']


class ChatMessageSerializer(serializers.ModelSerializer):
    class Meta:
        model = ChatMessage
        fields = ['id', 'role', 'content', 'created_at']
        read_only_fields = ['id', 'created_at']


class ChatSessionSerializer(serializers.ModelSerializer):
    messages = ChatMessageSerializer(many=True, read_only=True)
    last_message = serializers.SerializerMethodField()

    class Meta:
        model = ChatSession
        fields = ['id', 'visitor_name', 'visitor_email', 'ip_address', 'message_count', 'created_at', 'updated_at', 'messages', 'last_message']
        read_only_fields = ['id', 'created_at', 'updated_at']

    def get_last_message(self, obj):
        msg = obj.messages.order_by('-created_at').first()
        return msg.content[:100] if msg else ''


class ChatSessionListSerializer(serializers.ModelSerializer):
    last_message = serializers.SerializerMethodField()

    class Meta:
        model = ChatSession
        fields = ['id', 'visitor_name', 'visitor_email', 'message_count', 'created_at', 'updated_at', 'last_message']

    def get_last_message(self, obj):
        msg = obj.messages.order_by('-created_at').first()
        return msg.content[:100] if msg else ''


class DashboardStatsSerializer(serializers.Serializer):
    total_posts = serializers.IntegerField()
    published_posts = serializers.IntegerField()
    draft_posts = serializers.IntegerField()
    total_views = serializers.IntegerField()
    total_contacts = serializers.IntegerField()
    unread_contacts = serializers.IntegerField()
    total_categories = serializers.IntegerField()
    total_tags = serializers.IntegerField()
    recent_posts = BlogPostListSerializer(many=True)
    recent_contacts = ContactSubmissionSerializer(many=True)
    analytics = SiteAnalyticsSerializer(many=True)
