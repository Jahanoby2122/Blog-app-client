# Prisma Blog Client

A modern, full-stack blog application built with Next.js, featuring user authentication, blog management, and separate dashboards for admins and users. This client-side application integrates with a Prisma-powered backend for seamless data management.

## Features

- **User Authentication**: Secure login and signup functionality with role-based access (Admin, User).
- **Blog Management**: Create, read, update, and delete blog posts.
- **Dashboards**:
  - Admin Dashboard: Manage users, blogs, and system settings.
  - User Dashboard: Personal blog management and profile settings.
- **Responsive Design**: Built with Tailwind CSS and shadcn/ui components for a modern, mobile-friendly interface.
- **Routing**: Advanced Next.js App Router with parallel routes and layouts for different user roles.
- **Error Handling**: Custom error pages and loading states for better user experience.

## Tech Stack

- **Frontend**: Next.js 14 (App Router), TypeScript, React
- **Styling**: Tailwind CSS, shadcn/ui components
- **Authentication**: Custom auth client with role management
- **Database**: Prisma (backend integration)
- **Build Tools**: ESLint, PostCSS, pnpm
- **Deployment**: Ready for Vercel or other platforms

## Getting Started

### Prerequisites

- Node.js (version 18 or higher)
- pnpm (recommended package manager)

### Installation

1. Clone the repository:
   ```bash
   git clone <repository-url>
   cd prisma-blog-client
   ```

2. Install dependencies:
   ```bash
   pnpm install
   ```

3. Set up environment variables:
   - Copy `.env.example` to `.env.local` and fill in the required values (e.g., database URL, auth secrets).

4. Run the development server:
   ```bash
   pnpm dev
   ```

5. Open [http://localhost:3000](http://localhost:3000) in your browser.

### Build for Production

```bash
pnpm build
pnpm start
```

## Project Structure

```
src/
├── app/                 # Next.js App Router pages and layouts
│   ├── (commonLayout)/  # Public pages (home, about, blogs, etc.)
│   ├── (dashboardLayout)/ # Protected dashboard layouts
│   └── (practices)/     # Additional practice/demo pages
├── components/          # Reusable UI components
│   ├── ui/              # shadcn/ui components
│   └── module/          # Feature-specific components
├── lib/                 # Utility libraries and configurations
├── providers/           # Context providers (theme, etc.)
├── services/            # API service functions
├── types/               # TypeScript type definitions
├── hooks/               # Custom React hooks
└── constants/           # Application constants
```

## Contributing

1. Fork the repository
2. Create a feature branch (`git checkout -b feature/amazing-feature`)
3. Commit your changes (`git commit -m 'Add some amazing feature'`)
4. Push to the branch (`git push origin feature/amazing-feature`)
5. Open a Pull Request

## License

This project is licensed under the MIT License - see the [LICENSE](LICENSE) file for details.

## Learn More

- [Next.js Documentation](https://nextjs.org/docs)
- [Prisma Documentation](https://www.prisma.io/docs)
- [Tailwind CSS](https://tailwindcss.com/docs)
- [shadcn/ui](https://ui.shadcn.com/)
