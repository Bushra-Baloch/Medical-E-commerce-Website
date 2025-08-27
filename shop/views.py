from rest_framework import viewsets
from rest_framework.serializers import ModelSerializer
from .models import Category, Product
from django.http import HttpResponse
from django.shortcuts import render
def home(request):
    return HttpResponse("<h1>Welcome to Medical Supplies Store</h1>")

def home(request):
    return render(request, "index.html") 
class CategorySerializer(ModelSerializer):
    class Meta:
        model = Category
        fields = ["id", "name", "slug"]


class ProductSerializer(ModelSerializer):
    category = CategorySerializer(read_only=True)

    class Meta:
        model = Product
        fields = [
            "id",
            "name",
            "slug",
            "description",
            "price_cents",
            "stock",
            "image",
            "category",
            "created_at",
            "updated_at",
        ]


class CategoryViewSet(viewsets.ReadOnlyModelViewSet):
    queryset = Category.objects.all().order_by("name")
    serializer_class = CategorySerializer


class ProductViewSet(viewsets.ReadOnlyModelViewSet):
    serializer_class = ProductSerializer
    lookup_field = "slug"

    def get_queryset(self):
        queryset = Product.objects.select_related("category").all().order_by("-created_at")
        request = self.request
        q = (request.GET.get("q") or "").strip()
        category_slug = (request.GET.get("category") or "").strip()

        if q:
            queryset = queryset.filter(models.Q(name__icontains=q) | models.Q(description__icontains=q))
        if category_slug:
            queryset = queryset.filter(category__slug=category_slug)

        return queryset
