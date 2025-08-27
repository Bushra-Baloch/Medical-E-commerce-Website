from django.core.management.base import BaseCommand
from shop.models import Category, Product


class Command(BaseCommand):
    help = "Seed demo categories and products for development"

    def handle(self, *args, **options):
        self.stdout.write("Seeding demo data…")

        categories = [
            ("Diagnostic Equipment", "diagnostic-equipment"),
            ("Surgical Instruments", "surgical-instruments"),
            ("Lab Consumables", "lab-consumables"),
        ]

        slug_to_category = {}
        for name, slug in categories:
            category, _ = Category.objects.get_or_create(slug=slug, defaults={"name": name})
            slug_to_category[slug] = category

        demo_products = [
            ("Digital Thermometer", "digital-thermometer", "Fast-read thermometer.", 1999, "diagnostic-equipment", "https://images.unsplash.com/photo-1559757148-5c350d0d3c56?w=400&h=300&fit=crop"),
            ("Blood Pressure Monitor", "blood-pressure-monitor", "Upper arm automatic monitor.", 5599, "diagnostic-equipment", "https://images.unsplash.com/photo-1576091160399-112ba8d25d1f?w=400&h=300&fit=crop"),
            ("Scalpel Set", "scalpel-set", "Stainless steel surgical scalpels.", 3499, "surgical-instruments", "https://images.unsplash.com/photo-1559757148-5c350d0d3c56?w=400&h=300&fit=crop"),
            ("Petri Dishes (Pack of 20)", "petri-dishes-20", "Sterile polystyrene dishes.", 1299, "lab-consumables", "https://images.unsplash.com/photo-1581094794329-c8112a89af12?w=400&h=300&fit=crop"),
            ("Micropipette", "micropipette", "Adjustable 0.5–10 µL.", 8999, "lab-consumables", "https://images.unsplash.com/photo-1581094794329-c8112a89af12?w=400&h=300&fit=crop"),
            ("Surgical Gloves (Box)", "surgical-gloves-box", "Latex-free, powder-free.", 2499, "surgical-instruments", "https://images.unsplash.com/photo-1587854692152-cbe660dbde88?w=400&h=300&fit=crop"),
        ]

        created_count = 0
        updated_count = 0
        for name, slug, desc, cents, cat_slug, image_url in demo_products:
            category = slug_to_category[cat_slug]
            product, created = Product.objects.get_or_create(
                slug=slug,
                defaults={
                    "name": name,
                    "description": desc,
                    "price_cents": cents,
                    "stock": 25,
                    "category": category,
                    "image": image_url,
                },
            )
            if created:
                created_count += 1
            elif not product.image:  # Update existing product if it doesn't have an image
                product.image = image_url
                product.save()
                updated_count += 1

        self.stdout.write(self.style.SUCCESS(f"Seeding complete. Created {created_count} products, updated {updated_count} products with images."))

