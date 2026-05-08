import '@/lib/errorReporter';
import { enableMapSet } from "immer";
enableMapSet();
import { StrictMode } from 'react'
import { createRoot } from 'react-dom/client'
import {
  createBrowserRouter,
  RouterProvider,
} from "react-router-dom";
import { QueryClient, QueryClientProvider } from '@tanstack/react-query';
import { ErrorBoundary } from '@/components/ErrorBoundary';
import { RouteErrorBoundary } from '@/components/RouteErrorBoundary';
import '@/index.css'
import { HomePage } from '@/pages/HomePage'
import { CatalogPage } from '@/pages/CatalogPage'
import { MatcherPage } from '@/pages/MatcherPage'
import { RescueTrackerPage } from '@/pages/RescueTrackerPage'
import { CatProfilePage } from '@/pages/CatProfilePage'
import { CommunityPage } from '@/pages/CommunityPage'
import { ApplyPage } from '@/pages/ApplyPage'
import { DashboardPage } from '@/pages/DashboardPage'
import { RootLayout } from '@/components/layout/RootLayout'
const queryClient = new QueryClient();
const router = createBrowserRouter([
  {
    path: "/",
    element: (
      <RootLayout>
        <HomePage />
      </RootLayout>
    ),
    errorElement: <RouteErrorBoundary />,
  },
  {
    path: "/adopt",
    element: (
      <RootLayout>
        <CatalogPage />
      </RootLayout>
    ),
    errorElement: <RouteErrorBoundary />,
  },
  {
    path: "/matcher",
    element: (
      <RootLayout>
        <MatcherPage />
      </RootLayout>
    ),
    errorElement: <RouteErrorBoundary />,
  },
  {
    path: "/rescue",
    element: (
      <RootLayout>
        <RescueTrackerPage />
      </RootLayout>
    ),
    errorElement: <RouteErrorBoundary />,
  },
  {
    path: "/community",
    element: (
      <RootLayout>
        <CommunityPage />
      </RootLayout>
    ),
    errorElement: <RouteErrorBoundary />,
  },
  {
    path: "/apply/:catId",
    element: (
      <RootLayout>
        <ApplyPage />
      </RootLayout>
    ),
    errorElement: <RouteErrorBoundary />,
  },
  {
    path: "/dashboard",
    element: (
      <RootLayout>
        <DashboardPage />
      </RootLayout>
    ),
    errorElement: <RouteErrorBoundary />,
  },
  {
    path: "/profile",
    element: (
      <RootLayout>
        <DashboardPage />
      </RootLayout>
    ),
    errorElement: <RouteErrorBoundary />,
  },
  {
    path: "/cat/:id",
    element: (
      <RootLayout>
        <CatProfilePage />
      </RootLayout>
    ),
    errorElement: <RouteErrorBoundary />,
  },
]);
createRoot(document.getElementById('root')!).render(
  <StrictMode>
    <QueryClientProvider client={queryClient}>
      <ErrorBoundary>
        <RouterProvider router={router} />
      </ErrorBoundary>
    </QueryClientProvider>
  </StrictMode>,
)