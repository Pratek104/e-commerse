# E-COMMERCE WEBSITE DOCUMENTATION

## 1. Introduction

### Overview
HamroPasal is a modern, full-stack e-commerce web application built with Next.js 14, featuring a sleek black and white design. It provides a complete online shopping experience with product browsing, cart management, secure checkout via Stripe, and an admin dashboard for product management.

### Objective
To create a production-ready e-commerce platform that offers:
- Seamless user experience with modern UI/UX
- Secure authentication and authorization
- Real-time cart management
- Integrated payment processing
- Admin capabilities for product management
- Responsive design for all devices

### Scope
The system includes:
- User registration and authentication
- Product catalog with search and filtering
- Shopping cart functionality
- Stripe payment integration
- Order history tracking
- Admin dashboard for CRUD operations
- User-specific cart persistence

## 2. System Requirements

### Hardware Requirements
- **Processor**: Intel Core i3 or equivalent (minimum)
- **RAM**: 4GB (minimum), 8GB (recommended)
- **Storage**: 500MB free space
- **Network**: Stable internet connection

### Software Requirements
- **Operating System**: Windows 10/11, macOS, or Linux
- **Node.js**: Version 18.x or higher
- **PostgreSQL**: Version 14.x or higher
- **Web Browser**: Chrome, Firefox, Safari, or Edge (latest versions)
- **Code Editor**: VS Code (recommended)

### Technologies Used

**Frontend:**
- Next.js 14 (App Router)
- React 19
- TypeScript
- Tailwind CSS
- Zustand (State Management)
- Lucide React (Icons)

**Backend:**
- Next.js API Routes
- Prisma ORM
- PostgreSQL Database
- NextAuth.js (Custom JWT Authentication)

**Payment:**
- Stripe API (Test Mode)

**Development Tools:**
- ESLint
- TypeScript
- Prisma Studio

## 3. System Design

### Architecture Diagram
```
┌─────────────────────────────────────────────────────────┐
│                     Client Browser                       │
│                    (React/Next.js)                       │
└────────────────────┬────────────────────────────────────┘
                     │
                     ▼
┌─────────────────────────────────────────────────────────┐
│                  Next.js Frontend                        │
│  ┌──────────┐  ┌──────────┐  ┌──────────┐             │
│  │  Pages   │  │Components│  │  Zustand │             │
│  │          │  │          │  │  Store   │             │
│  └──────────┘  └──────────┘  └──────────┘             │
└────────────────────┬────────────────────────────────────┘
                     │
                     ▼
┌─────────────────────────────────────────────────────────┐
│              Next.js API Routes                          │
│  ┌──────────┐  ┌──────────┐  ┌──────────┐             │
│  │   Auth   │  │ Products │  │  Orders  │             │
│  │   Cart   │  │ Checkout │  │          │             │
│  └──────────┘  └──────────┘  └──────────┘             │
└────────────────────┬────────────────────────────────────┘
                     │
        ┌────────────┴────────────┐
        ▼                         ▼
┌──────────────┐          ┌──────────────┐
│   Prisma     │          │    Stripe    │
│     ORM      │          │     API      │
└──────┬───────┘          └──────────────┘
       │
       ▼
┌──────────────┐
│  PostgreSQL  │
│   Database   │
└──────────────┘
```

### Workflow Diagram
```
User Registration/Login Flow:
User → Sign Up/Sign In Page → API Route → Database → JWT Token → User Session

Product Browsing Flow:
User → Products Page → API Route → Database → Product List → Display

Add to Cart Flow:
User → Product Card → Add Button → Cart Store → API Route → Database → Cart Updated

Checkout Flow:
User → Cart Page → Checkout Button → Stripe API → Payment Page → Success → Order Created
```

### Data Flow Diagram
```
Level 0 (Context Diagram):
┌──────┐     ┌─────────────────┐     ┌──────────┐
│ User │────▶│  HamroPasal     │────▶│ Database │
└──────┘     │  E-Commerce     │     └──────────┘
             │  System         │
┌──────┐     │                 │     ┌──────────┐
│Admin │────▶│                 │────▶│  Stripe  │
└──────┘     └─────────────────┘     └──────────┘
```

## 4. Modules Description

### User Module
**Features:**
- User registration with email and password
- Secure login with JWT authentication
- Password hashing using bcrypt
- Session management
- User profile data storage

**Key Files:**
- `/app/api/auth/login/route.ts` - Login API
- `/app/api/register/route.ts` - Registration API
- `/lib/auth-utils.ts` - JWT token management
- `/lib/auth-context.tsx` - Authentication context provider

### Product Module
**Features:**
- Display all products with pagination
- Product search functionality
- Category-based filtering
- Product detail view
- Featured products section
- Stock management

**Key Files:**
- `/app/products/page.tsx` - Products listing page
- `/app/product/[id]/page.tsx` - Product detail page
- `/app/api/products/route.ts` - Products API
- `/components/ProductCard.tsx` - Product card component

### Cart Module
**Features:**
- Add products to cart
- Update product quantities
- Remove products from cart
- Real-time total calculation
- User-specific cart persistence
- Cart stored in database

**Key Files:**
- `/app/cart/page.tsx` - Cart page
- `/app/api/cart/route.ts` - Cart API
- `/lib/store/cart-store.ts` - Zustand cart store

### Order Module
**Features:**
- Order creation after successful payment
- Order history viewing
- Order details with items
- Order status tracking
- Stripe session integration

**Key Files:**
- `/app/orders/page.tsx` - Orders history page
- `/app/api/orders/route.ts` - Orders API
- `/app/checkout/success/page.tsx` - Order confirmation page

### Admin Panel
**Features:**
- Product CRUD operations
- Add new products
- Edit existing products
- Delete products
- Manage product categories
- Set featured products
- Stock management

**Key Files:**
- `/app/admin/page.tsx` - Admin dashboard
- Role-based access control
- Protected routes for admin only

## 5. Database Design

### ER Diagram
```
┌─────────────┐         ┌─────────────┐
│    User     │         │   Product   │
├─────────────┤         ├─────────────┤
│ id (PK)     │         │ id (PK)     │
│ name        │         │ name        │
│ email       │         │ description │
│ password    │         │ price       │
│ role        │         │ image       │
└──────┬──────┘         │ category    │
       │                │ stock       │
       │                │ featured    │
       │                └──────┬──────┘
       │                       │
       │                       │
       ▼                       ▼
┌─────────────┐         ┌─────────────┐
│    Cart     │         │  CartItem   │
├─────────────┤         ├─────────────┤
│ id (PK)     │◄────────│ id (PK)     │
│ userId (FK) │         │ cartId (FK) │
└──────┬──────┘         │ productId   │
       │                │ quantity    │
       │                └─────────────┘
       │
       ▼
┌─────────────┐         ┌─────────────┐
│    Order    │         │  OrderItem  │
├─────────────┤         ├─────────────┤
│ id (PK)     │◄────────│ id (PK)     │
│ userId (FK) │         │ orderId(FK) │
│ total       │         │ productId   │
│ status      │         │ quantity    │
│ stripeId    │         │ price       │
└─────────────┘         └─────────────┘
```


### Table Descriptions

**User Table:**
| Column | Type | Description |
|--------|------|-------------|
| id | String (PK) | Unique user identifier |
| name | String | User's full name |
| email | String (Unique) | User's email address |
| password | String | Hashed password |
| role | String | User role (user/admin) |
| createdAt | DateTime | Account creation timestamp |
| updatedAt | DateTime | Last update timestamp |

**Product Table:**
| Column | Type | Description |
|--------|------|-------------|
| id | String (PK) | Unique product identifier |
| name | String | Product name |
| description | Text | Product description |
| price | Float | Product price |
| image | String | Product image URL |
| category | String | Product category |
| stock | Integer | Available quantity |
| featured | Boolean | Featured product flag |
| createdAt | DateTime | Creation timestamp |
| updatedAt | DateTime | Last update timestamp |

**Cart Table:**
| Column | Type | Description |
|--------|------|-------------|
| id | String (PK) | Unique cart identifier |
| userId | String (FK) | Reference to User |
| createdAt | DateTime | Creation timestamp |
| updatedAt | DateTime | Last update timestamp |

**CartItem Table:**
| Column | Type | Description |
|--------|------|-------------|
| id | String (PK) | Unique cart item identifier |
| cartId | String (FK) | Reference to Cart |
| productId | String (FK) | Reference to Product |
| quantity | Integer | Item quantity |
| createdAt | DateTime | Creation timestamp |
| updatedAt | DateTime | Last update timestamp |

**Order Table:**
| Column | Type | Description |
|--------|------|-------------|
| id | String (PK) | Unique order identifier |
| userId | String (FK) | Reference to User |
| total | Float | Order total amount |
| status | String | Order status |
| stripeSessionId | String | Stripe session ID |
| createdAt | DateTime | Order creation timestamp |
| updatedAt | DateTime | Last update timestamp |

**OrderItem Table:**
| Column | Type | Description |
|--------|------|-------------|
| id | String (PK) | Unique order item identifier |
| orderId | String (FK) | Reference to Order |
| productId | String (FK) | Reference to Product |
| quantity | Integer | Item quantity |
| price | Float | Item price at purchase |
| createdAt | DateTime | Creation timestamp |

## 6. Implementation

### Main Code Files and Logic

**Authentication System (`/lib/auth-utils.ts`):**
- Uses JWT (JSON Web Tokens) for session management
- Tokens stored in HTTP-only cookies for security
- Password hashing with bcrypt (10 rounds)
- Session expiry set to 7 days
- Custom authentication without NextAuth dependency

**Cart Management (`/lib/store/cart-store.ts`):**
- Zustand store for client-side state management
- Syncs with database via API calls
- Real-time total calculation
- Optimistic UI updates
- User-specific cart persistence

**API Routes Structure:**
```
/api
├── auth
│   ├── login - User authentication
│   ├── logout - Session termination
│   ├── me - Get current user
│   └── [...nextauth] - Legacy route
├── register - User registration
├── products
│   ├── GET - List all products
│   ├── POST - Create product (admin)
│   └── [id]
│       ├── GET - Get single product
│       ├── PUT - Update product (admin)
│       └── DELETE - Delete product (admin)
├── cart
│   ├── GET - Get user cart
│   ├── POST - Add to cart
│   ├── PUT - Update quantity
│   └── DELETE - Remove from cart
├── checkout - Create Stripe session
└── orders
    ├── GET - Get user orders
    └── POST - Create order
```

**Stripe Integration (`/app/api/checkout/route.ts`):**
- Creates Stripe checkout session
- Converts cart items to line items
- Handles success/cancel URLs
- Stores minimal metadata (user ID)
- Test mode configuration

**Database Operations:**
- Prisma ORM for type-safe queries
- Connection pooling for performance
- Automatic migrations
- Seed data for development

**UI Components:**
- Server components for initial data fetching
- Client components for interactivity
- Responsive design with Tailwind CSS
- Custom animations and transitions
- Optimized images with Next.js Image

## 7. Testing

### Testing Strategy
1. **Manual Testing**: User flow testing for all features
2. **API Testing**: Testing all API endpoints
3. **UI Testing**: Cross-browser compatibility
4. **Payment Testing**: Stripe test mode validation
5. **Security Testing**: Authentication and authorization

### Test Cases and Results

**User Authentication:**
| Test Case | Input | Expected Output | Status |
|-----------|-------|-----------------|--------|
| Valid Login | test@example.com / test123 | Login successful | ✅ Pass |
| Invalid Password | test@example.com / wrong | Error message | ✅ Pass |
| Registration | New user data | Account created | ✅ Pass |
| Duplicate Email | Existing email | Error message | ✅ Pass |

**Product Management:**
| Test Case | Input | Expected Output | Status |
|-----------|-------|-----------------|--------|
| View Products | Navigate to /products | Products displayed | ✅ Pass |
| Search Products | "headphones" | Filtered results | ✅ Pass |
| Filter by Category | "Electronics" | Category products | ✅ Pass |
| View Product Detail | Click product | Detail page shown | ✅ Pass |

**Cart Operations:**
| Test Case | Input | Expected Output | Status |
|-----------|-------|-----------------|--------|
| Add to Cart | Click Add button | Item added | ✅ Pass |
| Update Quantity | Click +/- buttons | Quantity updated | ✅ Pass |
| Remove Item | Click remove | Item removed | ✅ Pass |
| Calculate Total | Multiple items | Correct total | ✅ Pass |
| Cart Persistence | Logout/Login | Cart maintained | ✅ Pass |

**Checkout Process:**
| Test Case | Input | Expected Output | Status |
|-----------|-------|-----------------|--------|
| Proceed to Checkout | Click checkout | Stripe page opens | ✅ Pass |
| Test Payment | 4242 4242 4242 4242 | Payment successful | ✅ Pass |
| Order Creation | Complete payment | Order saved | ✅ Pass |
| Cart Clearing | After checkout | Cart emptied | ✅ Pass |

**Admin Panel:**
| Test Case | Input | Expected Output | Status |
|-----------|-------|-----------------|--------|
| Access Control | Non-admin user | Access denied | ✅ Pass |
| Add Product | Product data | Product created | ✅ Pass |
| Edit Product | Updated data | Product updated | ✅ Pass |
| Delete Product | Product ID | Product deleted | ✅ Pass |

## 8. Screenshots

### Home Page
- Hero section with welcome message
- Featured products grid (8 products)
- Category navigation (8 categories)
- Modern black and white design
- Responsive layout

### Product Page
- Product grid with search bar
- Category filter buttons
- Product cards with images
- Hover effects and animations
- Add to cart functionality

### Cart Page
- Cart items list with images
- Quantity controls (+/- buttons)
- Real-time total calculation
- Order summary sidebar
- Proceed to checkout button

### Checkout Page
- Stripe-hosted payment form
- Secure payment processing
- Test card information
- Success/cancel handling

### Admin Panel
- Product management table
- Add/Edit product form
- Delete confirmation
- Featured product toggle
- Stock management

## 9. Conclusion and Future Scope

### Conclusion
HamroPasal successfully demonstrates a modern, full-stack e-commerce solution with:
- Clean, maintainable code architecture
- Secure authentication and payment processing
- Responsive and accessible UI
- Real-time cart management
- Admin capabilities
- Production-ready deployment structure

The application showcases best practices in:
- Next.js 14 App Router usage
- TypeScript for type safety
- Database design with Prisma
- State management with Zustand
- Modern UI/UX design principles

### Future Scope
**Enhanced Features:**
1. Product reviews and ratings system
2. Wishlist functionality
3. Advanced search with filters (price range, ratings)
4. Product recommendations based on browsing history
5. Email notifications for orders
6. Order tracking with status updates
7. Multiple payment methods (PayPal, Apple Pay)
8. Product variants (size, color)
9. Inventory alerts for low stock
10. Sales and discount management

**Technical Improvements:**
1. Implement Redis for caching
2. Add comprehensive unit and integration tests
3. Set up CI/CD pipeline
4. Implement rate limiting
5. Add image upload functionality
6. Optimize database queries
7. Implement server-side pagination
8. Add analytics dashboard
9. Multi-language support
10. Progressive Web App (PWA) features

**Business Features:**
1. Vendor/multi-seller support
2. Subscription products
3. Gift cards and coupons
4. Loyalty program
5. Affiliate marketing system
6. Advanced analytics and reporting
7. Customer support chat
8. Social media integration
9. Mobile app development
10. AI-powered product recommendations

## 10. References

**Documentation:**
- Next.js Documentation: https://nextjs.org/docs
- React Documentation: https://react.dev
- Prisma Documentation: https://www.prisma.io/docs
- Stripe API Documentation: https://stripe.com/docs/api
- Tailwind CSS Documentation: https://tailwindcss.com/docs
- TypeScript Documentation: https://www.typescriptlang.org/docs

**Libraries and Tools:**
- Zustand: https://github.com/pmndrs/zustand
- Lucide Icons: https://lucide.dev
- bcryptjs: https://github.com/dcodeIO/bcrypt.js
- jose (JWT): https://github.com/panva/jose

**Learning Resources:**
- Next.js 14 Tutorial: https://nextjs.org/learn
- Prisma Getting Started: https://www.prisma.io/docs/getting-started
- Stripe Integration Guide: https://stripe.com/docs/payments/checkout
- PostgreSQL Tutorial: https://www.postgresql.org/docs

**Design Inspiration:**
- Unsplash (Product Images): https://unsplash.com
- Modern E-commerce UI Patterns
- Minimalist Design Principles

---

**Project Information:**
- **Project Name**: HamroPasal E-Commerce Platform
- **Version**: 1.0.0
- **Technology Stack**: Next.js 14, React 19, TypeScript, PostgreSQL, Prisma, Stripe
- **License**: MIT
- **Development Period**: 2024

**Test Credentials:**
- Regular User: test@example.com / test123
- Admin User: admin@hamropasal.com / admin123
- Stripe Test Card: 4242 4242 4242 4242

**Setup Instructions:**
1. Clone the repository
2. Install dependencies: `npm install`
3. Set up PostgreSQL database
4. Configure environment variables in `.env`
5. Run migrations: `npx prisma db push`
6. Seed database: `npm run db:seed`
7. Start development server: `npm run dev`
8. Access at: http://localhost:3000

---

*End of Documentation*
