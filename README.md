# Admin Panel - E-commerce

Admin panel for managing the e-commerce application.

## Features

- 📦 **Product Management**: Create, read, update, and delete products
- 🏷️ **Categories**: 10 predefined categories (Shoes, Bag, Cap, Dress, Watch, Belts, Sunglasses, Fancy, Perfume, Kids)
- 👥 **Gender Filtering**: Men, Women, Unisex, Kids
- 🔍 **Search & Filter**: Search products and filter by category/gender
- 📊 **Dashboard**: Overview of products and quick actions

## Tech Stack

- **React 18** with TypeScript
- **Redux Toolkit** for state management
- **React Router** for navigation
- **Tailwind CSS** for styling
- **Axios** for API calls
- **Lucide React** for icons

## Installation

```bash
cd admin

# Install dependencies
npm install

# Create environment file
echo "REACT_APP_API_URL=http://localhost:5000/api" > .env

# Start development server
npm start
```

The admin panel will run on `http://localhost:3001`

## Usage

### Dashboard
- View statistics
- Quick access to add products or view all products

### Products
- **List View**: See all products in a table with filters
- **Add Product**: Create new products with all details
- **Edit Product**: Update existing products
- **Delete Product**: Remove products (with confirmation)

### Product Fields
- **Name**: Product name (auto-generates slug)
- **Slug**: URL-friendly identifier
- **Description**: Product description
- **Price**: Product price in USD
- **Category**: Select from 10 categories
- **Gender**: Men, Women, Unisex, or Kids
- **Image URL**: Product image URL
- **Stock**: Available quantity
- **Featured**: Mark as featured product

## Categories

1. Shoes
2. Bag
3. Cap
4. Dress
5. Watch
6. Belts
7. Sunglasses
8. Fancy
9. Perfume
10. Kids

## Gender Options

- Men
- Women
- Unisex
- Kids

## API Integration

The admin panel connects to the backend API at `http://localhost:5000/api`

### Endpoints Used
- `GET /products` - List products with filters
- `GET /products/id/:id` - Get product by ID
- `POST /products` - Create product
- `PUT /products/:id` - Update product
- `DELETE /products/:id` - Delete product

## Development

```bash
npm start      # Start development server
npm run build  # Build for production
npm test       # Run tests
```

## License

MIT
