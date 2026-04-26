from django.shortcuts import render
from rest_framework.response import Response
from .serializers import *
from rest_framework.decorators import api_view,permission_classes
from rest_framework.permissions import IsAuthenticated,AllowAny
from rest_framework import status
from rest_framework.viewsets import ModelViewSet
from rest_framework.permissions import IsAuthenticated

# Create your views here.
@api_view(['POST'])
@permission_classes([AllowAny])
def create_user(request):
    if request.method == 'POST':
        serializer = UserSerializer(data=request.data)
        if serializer.is_valid():
            serializer.save()
            return Response({"Message":"Registration Successful"},status=status.HTTP_201_CREATED)
        return Response(serializer.errors,status=status.HTTP_400_BAD_REQUEST)


class UserView(ModelViewSet):
    queryset = User.objects.all()
    permission_classes = [AllowAny]
    def get_serializer_class(self):
        if self.request.method in ["POST", "PATCH", "PUT"]:
            return UserSerializer
        return UserReadSerializer
    

@api_view(['POST'])
@permission_classes([IsAuthenticated])
def toggle_like(request, post_id):
    user = request.user
    post = Post.objects.get(id=post_id)

    like = Like.objects.filter(user=user, post=post).first()

    if like:
        like.delete()
        return Response({"message": "Unliked", "liked": False})
    else:
        Like.objects.create(user=user, post=post)
        return Response({"message": "Liked", "liked": True})
    


class PostView(ModelViewSet):
    queryset = Post.objects.all()
    permission_classes = [IsAuthenticated]
    def get_serializer_class(self):
        if self.request.method in ["POST", "PATCH", "PUT"]:
            return PostSerializer
        return PostReadSerializer
    def get_serializer_context(self):
        return {'request': self.request}
    


from rest_framework.decorators import api_view, permission_classes
from rest_framework.permissions import IsAuthenticated
from rest_framework.response import Response
from .models import Post, Comment

@api_view(['POST'])
@permission_classes([IsAuthenticated])
def add_comment(request, post_id):
    user = request.user
    post = Post.objects.get(id=post_id)

    text = request.data.get("text")

    comment = Comment.objects.create(
        user=user,
        post=post,
        text=text
    )

    return Response({
        "id": comment.id,
        "text": comment.text,
        "user": user.username
    })


# @api_view(['GET'])
# @permission_classes([IsAuthenticated])
# def comment_list(request):
#     comment = Comment.objects.all()
#     serializer = CommentSerializer(comment,many=True)
#     return Response(serializer.data,status=status.HTTP_200_OK)


@api_view(['GET'])
@permission_classes([IsAuthenticated])
def comment_list(request, post_id):
    comments = Comment.objects.filter(post_id=post_id)
    serializer = CommentSerializer(comments, many=True)
    return Response(serializer.data, status=status.HTTP_200_OK)