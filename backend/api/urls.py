from django.urls import path, include
from rest_framework.routers import DefaultRouter
from rest_framework_simplejwt.views import TokenObtainPairView, TokenRefreshView

from . import views

router = DefaultRouter()
router.register(r'admin/blogs', views.AdminBlogViewSet, basename='admin-blog')
router.register(r'admin/categories', views.AdminCategoryViewSet, basename='admin-category')
router.register(r'admin/tags', views.AdminTagViewSet, basename='admin-tag')
router.register(r'admin/contacts', views.AdminContactViewSet, basename='admin-contact')
router.register(r'admin/knowledge-base', views.AdminKnowledgeBaseViewSet, basename='admin-kb')
router.register(r'admin/chat-sessions', views.AdminChatSessionViewSet, basename='admin-chat')

urlpatterns = [
    # Auth
    path('auth/login/', TokenObtainPairView.as_view(), name='token_obtain_pair'),
    path('auth/refresh/', TokenRefreshView.as_view(), name='token_refresh'),
    path('auth/me/', views.me, name='auth-me'),

    # Public
    path('blog/', views.PublicBlogListView.as_view(), name='public-blog-list'),
    path('blog/<slug:slug>/', views.PublicBlogDetailView.as_view(), name='public-blog-detail'),
    path('categories/', views.PublicCategoryListView.as_view(), name='public-category-list'),
    path('contact/', views.PublicContactCreateView.as_view(), name='public-contact-create'),

    # Chat (public)
    path('chat/', views.chat_message, name='chat-message'),
    path('chat/history/', views.chat_history, name='chat-history'),

    # Admin
    path('admin/dashboard/', views.dashboard_stats, name='admin-dashboard'),
    path('admin/upload/', views.upload_image, name='admin-upload'),

    # Router
    path('', include(router.urls)),
]
