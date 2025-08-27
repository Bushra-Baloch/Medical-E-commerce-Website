<<<<<<< HEAD
# Medical E-commerce Website
=======
# Medical-E-commerce-Website

>>>>>>> b29a9585dfb20af5a9e053769f976fee85e2fffb

A professional e-commerce platform for medical, hospital, and lab products built with React frontend and Django backend.

## Features

- **Product Catalog**: Browse medical products by category
- **Search & Filter**: Find products by name/description and filter by category
- **Product Details**: View detailed product information with images
- **Shopping Cart**: Add/remove items and adjust quantities
- **Checkout**: Complete purchase process
- **Admin Panel**: Manage products, categories, and orders via Django admin
- **Image Support**: Product images with upload functionality

## Technology Stack

- **Frontend**: React, Vite, JavaScript, CSS
- **Backend**: Django, Django REST Framework
- **Database**: SQLite (development)
- **Image Processing**: Pillow

## Quick Start

### Prerequisites
- Python 3.8+
- Node.js 16+
- npm

### Backend Setup

1. **Activate virtual environment**:
   ```powershell
   venv\Scripts\Activate.ps1
   ```

2. **Install dependencies**:
   ```powershell
   pip install -r requirements.txt
   ```

3. **Run migrations**:
   ```powershell
   python manage.py migrate
   ```

4. **Seed demo data**:
   ```powershell
   python manage.py seed_demo
   ```

5. **Create superuser** (optional):
   ```powershell
   python manage.py createsuperuser
   ```

6. **Start Django server**:
   ```powershell
   python manage.py runserver
   ```
   Backend will be available at: http://127.0.0.1:8000/
   Admin panel: http://127.0.0.1:8000/admin/

### Frontend Setup

1. **Navigate to frontend directory**:
   ```powershell
   cd frontend
   ```

2. **Install dependencies**:
   ```powershell
   npm install
   ```

3. **Start development server**:
   ```powershell
   npm run dev -- --host
   ```
   Frontend will be available at: http://localhost:5173/ (or next available port)

## API Endpoints

- `GET /api/products/` - List all products
- `GET /api/products/{id}/` - Get product details
- `GET /api/categories/` - List all categories
- `GET /api/products/?search=term` - Search products
- `GET /api/products/?category__slug=category-slug` - Filter by category

## Project Structure

```
medi/
├── backend/                 # Django backend
│   ├── settings.py         # Django settings
│   └── urls.py            # Main URL configuration
├── shop/                   # Main Django app
│   ├── models.py          # Database models
│   ├── views.py           # API views
│   ├── admin.py           # Admin configuration
│   └── management/        # Custom commands
├── frontend/              # React frontend
│   ├── src/
│   │   ├── screens/       # Page components
│   │   ├── CartContext.jsx # Cart state management
│   │   ├── api.js         # API utilities
│   │   └── router.jsx     # Routing configuration
│   └── package.json
└── README.md
```

## Usage

1. **Browse Products**: Visit the homepage to see all products
2. **Search**: Use the search bar to find specific products
3. **Filter**: Use the category dropdown to filter products
4. **Add to Cart**: Click "Add to Cart" on any product
5. **View Cart**: Click the cart icon to see your items
6. **Checkout**: Complete the checkout form to finish purchase

## Admin Features

- **Product Management**: Add, edit, delete products
- **Category Management**: Organize products by categories
- **Image Upload**: Upload product images via admin interface
- **Order Tracking**: View and manage customer orders

## Development

### Adding New Products
1. Go to http://127.0.0.1:8000/admin/
2. Login with superuser credentials
3. Navigate to Products → Add Product
4. Fill in details and upload image
5. Save

### Customizing Styles
- Edit `frontend/src/index.css` for global styles
- Modify component-specific CSS classes in React components

### Database Changes
1. Modify models in `shop/models.py`
2. Create migrations: `python manage.py makemigrations`
3. Apply migrations: `python manage.py migrate`

## Troubleshooting

- **Port conflicts**: If ports are in use, the servers will automatically try the next available port
- **Image uploads**: Ensure Pillow is installed: `pip install Pillow`
- **CORS issues**: Backend is configured to allow all origins in development
- **Database issues**: Delete `db.sqlite3` and run migrations again

## Next Steps

- User authentication (login/register)
- Order persistence and database storage
- Payment integration
- Email notifications
- Advanced search filters
- Product reviews and ratings

