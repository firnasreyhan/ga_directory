import type { RouteObject } from 'react-router'
import { RootError } from './RootError'
import { RootLoading } from './RootLoading'

export const routes: RouteObject[] = [
  {
    path: '/',
    ErrorBoundary: RootError,
    HydrateFallback: RootLoading,
    lazy: async () => {
      const { HomePage } = await import('@/features/home')
      return { Component: HomePage }
    },
  },
]
