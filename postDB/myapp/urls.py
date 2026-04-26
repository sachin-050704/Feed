from django.urls import path,include
from .views import *
from rest_framework.routers import DefaultRouter

router = DefaultRouter()
router.register("users", UserView)
router.register("posts", PostView)

urlpatterns = [
    path('register/', create_user),
    path('like/<int:post_id>/', toggle_like),
    path('commentList/<int:post_id>/', comment_list),
    path('comment/<int:post_id>/', add_comment),
    path('', include(router.urls)),
]