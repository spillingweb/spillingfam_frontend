import {
  HeadContent,
  createRootRouteWithContext,
  redirect,
} from '@tanstack/react-router'
import { TanStackRouterDevtoolsPanel } from '@tanstack/react-router-devtools'
import { TanStackDevtools } from '@tanstack/react-devtools'

import { Layout } from '../components/Layout'
import { getCurrentUser } from '../lib/auth'

import appCss from '../styles.css?url'
import type { QueryClient } from '@tanstack/react-query'

interface MyRouterContext {
  queryClient: QueryClient
}

export const Route = createRootRouteWithContext<MyRouterContext>()({
  beforeLoad: async ({ location }) => {
    if (location.pathname === '/') return
    console.log(location)

    const user = await getCurrentUser()

    if (!user) {
      throw redirect({
        to: '/',
        search: {
          redirect: `${location.pathname}${location.searchStr}${location.hash}`,
        },
      })
    }
  },
  head: () => ({
    meta: [
      {
        charSet: 'utf-8',
      },
      {
        name: 'viewport',
        content: 'width=device-width, initial-scale=1',
      },
      {
        title: 'Spilling Familiehistorie',
      },
    ],
    links: [
      {
        rel: 'stylesheet',
        href: appCss,
      },
    ],
  }),
  component: Layout,
  errorComponent: ({ error }) => (
    <div className="min-h-dvh flex items-center justify-center px-6 text-center">
      <div>
        <h1 className="text-xl font-semibold mb-2">Noe gikk galt</h1>
        <p className="text-muted-foreground">
          {error instanceof Error ? error.message : 'Ukjent feil'}
        </p>
      </div>
    </div>
  ),
  shellComponent: ({ children }) => (
    <>
      <HeadContent />
      {children}
      <TanStackDevtools
        config={{
          position: 'bottom-right',
        }}
        plugins={[
          {
            name: 'Tanstack Router',
            render: <TanStackRouterDevtoolsPanel />,
          },
        ]}
      />
    </>
  ),
})
