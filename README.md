# Stock Management System

A production-ready inventory management web application for **Bismillah Mobile Phone & Repairing Center** built with modern web technologies.

## 🎯 Overview

This system provides comprehensive inventory management for mobile phone repair centers with role-based access control, advanced search capabilities, and detailed reporting features.

### Key Features

- **Role-Based Authentication** - Admin and Worker roles with specific permissions
- **Inventory Management** - Track phones, parts, and stock items with IMEI/SKU support
- **Hardware Compatibility Matrix** - Define which parts fit which phone models
- **Cost Management** - Buying cost, selling price, and minimum margin controls
- **Advanced Search** - Elasticsearch-powered search across phones and parts
- **Data Export** - CSV export functionality for reports
- **Responsive UI** - Modern interface built with Tailwind CSS and shadcn/ui

## 🛠 Tech Stack

- **Framework**: Next.js 14+ with App Router and TypeScript
- **Authentication**: Clerk (role-based access control)
- **Database**: PostgreSQL with Prisma ORM
- **Search Engine**: Elasticsearch
- **Styling**: Tailwind CSS + shadcn/ui components
- **Forms**: React Hook Form + Zod validation
- **State Management**: React Server Components + TanStack Query
- **Testing**: Vitest (unit tests) + Playwright (E2E tests)

## 🚀 Quick Start

### Prerequisites

- Node.js 18+ and npm
- PostgreSQL database
- Elasticsearch instance
- Clerk account for authentication

### Installation

1. **Clone and install dependencies**
   ```bash
   cd stock-management
   npm install
   ```

2. **Environment Configuration**
   
   Update `.env.local` with your credentials:
   ```env
   # Clerk Authentication
   NEXT_PUBLIC_CLERK_PUBLISHABLE_KEY=your_clerk_publishable_key
   CLERK_SECRET_KEY=your_clerk_secret_key

   # Database
   DATABASE_URL="postgresql://username:password@localhost:5432/stock_management"

   # Elasticsearch
   ELASTICSEARCH_NODE=http://localhost:9200
   ELASTICSEARCH_USERNAME=elastic
   ELASTICSEARCH_PASSWORD=your_password
   ```

3. **Database Setup**
   ```bash
   # Generate Prisma client
   npx prisma generate

   # Run database migrations
   npx prisma migrate dev --name init
   ```

4. **Start Development Server**
   ```bash
   npm run dev
   ```

   Open [http://localhost:3000](http://localhost:3000) to view the application.

## 📋 User Roles & Permissions

### Admin Role
- ✅ Full CRUD operations on all entities
- ✅ Manage categories, phone models, and parts
- ✅ Set buying/selling costs and minimum margins
- ✅ Configure hardware compatibility matrix
- ✅ Adjust inventory and record transactions
- ✅ User management and role assignment

### Worker Role
- ✅ View stock levels and availability
- ✅ Check current selling prices and margins
- ✅ View phone model specifications
- ✅ Check part compatibility information
- ❌ Cannot modify costs or base pricing
- ❌ Cannot edit categories/models/parts

## 🗄 Database Schema

### Core Entities

- **Users** - User accounts with Clerk integration and role assignment
- **Categories** - Phone categories (smartphones, tablets, etc.)
- **PhoneModels** - Specific phone models with brand and specifications
- **Parts** - Replacement parts with type classification
- **StockItems** - Individual inventory items with cost and pricing
- **Compatibility** - Matrix defining part-to-phone compatibility

## 🔍 Search Functionality

The application uses Elasticsearch for advanced search capabilities:

- **Full-text search** across phone models and parts
- **Filtered searches** by category, brand, part type
- **Auto-complete suggestions** for faster data entry
- **Real-time indexing** of inventory changes

## 🧪 Testing

### Unit Tests (Vitest)
```bash
npm run test
npm run test:watch
npm run test:coverage
```

### E2E Tests (Playwright)
```bash
npm run test:e2e
npm run test:e2e:ui
```

## 🚢 Deployment

### Build Application
```bash
npm run build
npm start
```

### Deployment Options
- **Vercel** (Recommended)
- **Docker**
- **Traditional Hosting**

## 🔧 Configuration

### Required Services

1. **PostgreSQL Database** - Main data storage
2. **Elasticsearch** - Search functionality
3. **Clerk Authentication** - User management and roles

### Environment Variables

All required environment variables are documented in `.env.local`.

## 📚 Code Structure

```
src/
├── app/                    # Next.js App Router pages
│   ├── (auth)/            # Authentication pages
│   ├── (dashboard)/       # Protected dashboard pages
│   │   ├── admin/         # Admin-only pages
│   │   └── worker/        # Worker-accessible pages
│   └── api/               # API routes
├── components/            # Reusable components
│   └── ui/               # shadcn/ui components
├── lib/                  # Utility libraries
│   ├── auth.ts           # Authentication helpers
│   ├── db.ts             # Database connection
│   ├── elasticsearch.ts  # Search functionality
│   └── validations.ts    # Zod schemas
└── types/                # TypeScript type definitions
```

## 🐛 Troubleshooting

### Common Issues

**Database Connection**: Check DATABASE_URL and ensure PostgreSQL is running
**Elasticsearch**: Verify ELASTICSEARCH_NODE URL and service availability
**Authentication**: Confirm Clerk environment variables are correct

## 🙏 Acknowledgments

Built with modern web technologies:
- [Next.js](https://nextjs.org/) - React framework
- [Clerk](https://clerk.com/) - Authentication solution
- [Prisma](https://prisma.io/) - Database ORM
- [Tailwind CSS](https://tailwindcss.com/) - CSS framework
- [shadcn/ui](https://ui.shadcn.com/) - UI components
- [Elasticsearch](https://www.elastic.co/) - Search engine

---

**Built for Bismillah Mobile Phone & Repairing Center** 📱⚡
