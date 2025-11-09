# HamroPasal - E-Commerce Platform

A full-featured e-commerce website built with Next.js 14, PostgreSQL, Prisma ORM, and Stripe payments.

## 🚀 Features

- **Product Management**: Browse, search, and filter products by category
- **User Authentication**: Sign up/login with NextAuth.js (credentials-based)
- **Shopping Cart**: Add/remove items with real-time updates using Zustand
- **Checkout**: Secure payment processing with Stripe
- **Order History**: View past orders and order details
- **Admin Dashboard**: Full CRUD operations for products
- **Responsive Design**: Mobile-first design with Tailwind CSS
- **Featured Products**: Highlight special products on homepage

## 🛠️ Tech Stack

- **Frontend**: Next.js 14 (App Router), React 19, Tailwind CSS
- **Backend**: Next.js API Routes
- **Database**: PostgreSQL with Prisma ORM
- **Authentication**: NextAuth.js
- **Payments**: Stripe
- **State Management**: Zustand
- **Icons**: Lucide React

## 📋 Prerequisites

- Node.js 18+ 
- PostgreSQL database
- Stripe account (for payments)

## 🔧 Installation

1. **Clone and navigate to the project**:
   ```bash
   cd hamropasal
   ```

2. **Install dependencies**:
   ```bash
   npm install
   ```

3. **Set up environment variables**:
   
   Copy `.env.example` to `.env` and update the values:
   ```bash
   DATABASE_URL="postgresql://user:password@localhost:5432/hamropasal?schema=public"
   NEXTAUTH_SECRET="your-secret-key-here"
   NEXTAUTH_URL="http://localhost:3000"
   STRIPE_SECRET_KEY="sk_test_your_stripe_secret_key"
   NEXT_PUBLIC_STRIPE_PUBLIC_KEY="pk_test_your_stripe_public_key"
   ```

   To generate a secure `NEXTAUTH_SECRET`:
   ```bash
   openssl rand -base64 32
   ```

4. **Set up the database**:
   ```bash
   npm run db:push
   ```

5. **Seed the database with sample data**:
   ```bash
   npm run db:seed
   ```

   This creates:
   - 100 sample products across 8 categories
   - Admin user: `admin@hamropasal.com` / `admin123`
   - Test user: `test@example.com` / `test123`

6. **Run the development server**:
   ```bash
   npm run dev
   ```

7. **Open your browser**:
   Navigate to [http://localhost:3000](http://localhost:3000)

## 📁 Project Structure

```
hamropasal/
├── app/
│   ├── api/              # API routes
│   │   ├── auth/         # NextAuth endpoints
│   │   ├── checkout/     # Stripe checkout
│   │   ├── orders/       # Order management
│   │   ├── products/     # Product CRUD
│   │   └── register/     # User registration
│   ├── admin/            # Admin dashboard
│   ├── auth/             # Authentication pages
│   ├── cart/             # Shopping cart
│   ├── checkout/         # Checkout success
│   ├── orders/           # Order history
│   ├── product/          # Product details
│   ├── products/         # Product listing
│   └── page.tsx          # Homepage
├── components/           # Reusable components
│   ├── Navbar.tsx
│   ├── ProductCard.tsx
│   └── Providers.tsx
├── lib/
│   ├── auth.ts           # NextAuth configuration
│   ├── prisma.ts         # Prisma client
│   └── store/
│       └── cart-store.ts # Zustand cart store
├── prisma/
│   ├── schema.prisma     # Database schema
│   └── seed.ts           # Seed data
└── .env                  # Environment variables
```

## 🗄️ Database Schema

### User
- Authentication and user profile
- Role-based access (user/admin)

### Product
- Product information (name, description, price, image, category, stock)
- Featured flag for homepage display

### Cart & CartItem
- User shopping cart with items

### Order & OrderItem
- Order history with line items
- Stripe session tracking

## 🔐 Authentication

### Test Credentials

**Regular User**:
- Email: `test@example.com`
- Password: `test123`

**Admin User**:
- Email: `admin@hamropasal.com`
- Password: `admin123`

## 💳 Stripe Integration

1. **Get your Stripe keys**:
   - Sign up at [stripe.com](https://stripe.com)
   - Get test API keys from Dashboard → Developers → API keys

2. **Update `.env`**:
   ```
   STRIPE_SECRET_KEY="sk_test_..."
   NEXT_PUBLIC_STRIPE_PUBLIC_KEY="pk_test_..."
   ```

3. **Test the checkout**:
   - Use test card: `4242 4242 4242 4242`
   - Any future expiry date
   - Any 3-digit CVC

## 🎨 Features Walkthrough

### Homepage
- Hero section with call-to-action
- Featured products grid
- Category navigation

### Products Page
- Search functionality
- Category filtering
- Responsive product grid

### Product Detail
- Large product image
- Add to cart with quantity selector
- Stock availability indicator

### Shopping Cart
- View all cart items
- Update quantities
- Remove items
- Order summary with total
- Proceed to Stripe checkout

### Checkout
- Stripe-hosted checkout page
- Secure payment processing
- Order confirmation

### Order History
- View all past orders
- Order details with items
- Order status tracking

### Admin Dashboard
- Add/edit/delete products
- Manage inventory
- Set featured products
- Category management

## 🚀 Deployment

### Database
1. Set up a PostgreSQL database (e.g., on Railway, Supabase, or Neon)
2. Update `DATABASE_URL` in production environment

### Vercel Deployment
1. Push code to GitHub
2. Import project in Vercel
3. Add environment variables
4. Deploy

### Post-Deployment
1. Run migrations: `npx prisma db push`
2. Seed database: `npm run db:seed`

## 📝 Available Scripts

- `npm run dev` - Start development server
- `npm run build` - Build for production
- `npm start` - Start production server
- `npm run db:push` - Push schema to database
- `npm run db:seed` - Seed database with sample data
- `npm run db:studio` - Open Prisma Studio

## 🔒 Security Notes

- Change `NEXTAUTH_SECRET` in production
- Use environment variables for all sensitive data
- Enable Stripe webhook signing in production
- Implement rate limiting for API routes
- Add input validation and sanitization

## 🎯 Future Enhancements

- Product reviews and ratings
- Wishlist functionality
- Advanced search with filters
- Email notifications
- Order tracking
- Multiple payment methods
- Product variants (size, color)
- Inventory management
- Sales analytics dashboard

## 📄 License

MIT License - feel free to use this project for learning or commercial purposes.

## 🤝 Contributing

Contributions are welcome! Please feel free to submit a Pull Request.

## 📧 Support

For issues or questions, please open an issue on GitHub.

---

Built with ❤️ using Next.js 14 and modern web technologies.
