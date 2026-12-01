import {
  createRootRoute,
  createRoute,
  createRouter,
  redirect,
} from '@tanstack/react-router'
import { Layout } from './components/Layout'
import { Greeter } from './pages/Greeter'
import { City } from './pages/City'
import { Region } from './pages/Region'

const rootRoute = createRootRoute({
  component: Layout,
})

const indexRoute = createRoute({
  getParentRoute: () => rootRoute,
  path: '/',
  beforeLoad: () => {
    throw redirect({ to: '/greeter' })
  },
})

const greeterRoute = createRoute({
  getParentRoute: () => rootRoute,
  path: '/greeter',
  component: Greeter,
})

const cityRoute = createRoute({
  getParentRoute: () => rootRoute,
  path: '/city',
  component: City,
})

const regionRoute = createRoute({
  getParentRoute: () => rootRoute,
  path: '/region',
  component: Region,
})

const routeTree = rootRoute.addChildren([indexRoute, greeterRoute, cityRoute, regionRoute])

export const router = createRouter({ routeTree })

declare module '@tanstack/react-router' {
  interface Register {
    router: typeof router
  }
}
