# Linkbird - Professional Lead Management Platform

A modern, responsive lead management platform built with React, TypeScript, and Tailwind CSS. This application replicates the core functionality of a professional lead generation and campaign management system.

## Features

### 🔐 Authentication System
- Email/password login and registration
- Google OAuth integration (mock implementation)
- Protected routes with automatic redirection
- Session management with Zustand

### 📊 Dashboard
- Overview of key metrics and KPIs
- Recent leads and active campaigns
- Quick action buttons for common tasks
- Responsive design with professional UI

### 👥 Lead Management
- Comprehensive leads table with search and filtering
- Sortable columns (name, company, status, last contact)
- Lead detail side sheet with full contact information
- Status tracking (Pending, Contacted, Responded, Converted)
- Infinite scrolling capabilities
- Mock data with realistic lead information

### 🎯 Campaign Management
- Campaign overview with performance metrics
- Status management (Draft, Active, Paused, Completed)
- Progress tracking with visual progress bars
- Success rate calculations
- Campaign actions (Edit, Pause/Resume, Delete)

### 🎨 Modern UI/UX
- Professional business application design
- Dark sidebar with collapsible navigation
- Responsive layout that works on all screen sizes
- Consistent design system with semantic color tokens
- Smooth animations and hover effects
- shadcn/ui components with custom variants

## Technology Stack

- **Frontend Framework**: React 18 with TypeScript
- **Build Tool**: Vite
- **Styling**: Tailwind CSS with custom design system
- **UI Components**: shadcn/ui with custom variants
- **State Management**: Zustand for client-side state
- **Data Fetching**: TanStack Query (React Query)
- **Routing**: React Router DOM
- **Icons**: Lucide React

## Project Structure

```
src/
├── components/
│   ├── auth/           # Authentication components
│   ├── layout/         # Layout components (Sidebar, Header)
│   ├── leads/          # Lead management components
│   └── ui/            # Reusable UI components (shadcn/ui)
├── data/
│   └── mockData.ts    # Mock data for leads and campaigns
├── hooks/             # Custom React hooks
├── pages/             # Main page components
├── stores/            # Zustand state management
└── lib/               # Utilities and helpers
```

## Getting Started

### Prerequisites
- Node.js (version 16 or higher)
- npm or yarn package manager

### Installation

1. Clone the repository:
```bash
git clone <repository-url>
cd linkbird-platform
```

2. Install dependencies:
```bash
npm install
```

3. Start the development server:
```bash
npm run dev
```

4. Open your browser and navigate to `http://localhost:8080`

### Login Credentials
For testing, you can use the pre-filled credentials:
- **Email**: demo@linkbird.ai
- **Password**: password

Or create a new account using the registration form.

## Design System

The application uses a comprehensive design system defined in `src/index.css` and `tailwind.config.ts`:

### Color Palette
- **Primary**: Professional blue (#3b82f6)
- **Success**: Growth green (#16a34a)
- **Warning**: Alert amber (#f59e0b)
- **Destructive**: Error red (#dc2626)

### Key Features
- HSL color values for better color manipulation
- Semantic color tokens (primary, success, warning, etc.)
- Professional gradients and shadows
- Status-specific styling for leads and campaigns
- Consistent spacing and typography

## Key Components

### Authentication
- `LoginForm` - Email/password authentication
- `RegisterForm` - User registration
- `AuthPage` - Authentication wrapper

### Layout
- `AppLayout` - Main application wrapper with authentication guard
- `AppSidebar` - Collapsible navigation sidebar
- `Header` - Top navigation with breadcrumbs and search

### Lead Management
- `LeadsTable` - Sortable, filterable leads table
- `LeadSheet` - Detailed lead information side panel
- Status badges with consistent styling

### Campaign Management
- Campaign overview with metrics
- Progress tracking and status management
- Performance indicators

## State Management

The application uses Zustand for state management:

- **Auth Store** (`useAuthStore`): User authentication state
- **UI Store** (`useUIStore`): UI state (sidebar, modals, filters)

## Mock Data

The application includes comprehensive mock data:
- 8 sample leads with various statuses
- 5 sample campaigns with different stages
- Realistic company names and contact information
- Proper date formatting and status progression

## Responsive Design

The application is fully responsive and works across:
- Desktop (1200px+)
- Tablet (768px - 1199px)
- Mobile (320px - 767px)

## Performance Optimizations

- React Query for efficient data fetching and caching
- Lazy loading and code splitting
- Optimized re-renders with proper state management
- Efficient table rendering with virtualization concepts

## Future Enhancements

- Real backend integration with proper API
- Advanced filtering and search capabilities
- Bulk actions for leads and campaigns
- Email integration for lead communication
- Advanced analytics and reporting
- Export functionality for leads and reports

## Contributing

1. Fork the repository
2. Create a feature branch
3. Make your changes
4. Test thoroughly
5. Submit a pull request

## License

This project is licensed under the MIT License.