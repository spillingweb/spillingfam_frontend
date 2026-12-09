import {
  HeadContent,
  createRootRouteWithContext,
  redirect,
} from '@tanstack/react-router'
import { TanStackRouterDevtoolsPanel } from '@tanstack/react-router-devtools'
import { TanStackDevtools } from '@tanstack/react-devtools'
import { Toaster } from 'react-hot-toast'

import { Layout } from '../components/Layout'
import { resolveCurrentUser } from '../lib/auth'

import appCss from '../styles.css?url'
import type { QueryClient } from '@tanstack/react-query'
import { CheckCircle } from 'lucide-react'

interface MyRouterContext {
  queryClient: QueryClient
}

export const Route = createRootRouteWithContext<MyRouterContext>()({
  beforeLoad: async ({ location, context }) => {
    const user = await resolveCurrentUser(context.queryClient)

    if (location.pathname !== '/' && !user) {
      throw redirect({
        to: '/',
        search: {
          redirect: `${location.pathname}${location.searchStr}${location.hash}`,
        },
      })
    }

    return { user }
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
      {
        rel: 'manifest',
        href: '/manifest.json'
      }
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
      <Toaster
        toastOptions={{
          duration: 4000,
          className: '',
          position: 'bottom-left',
          style: {
            border: '1px solid var(--border)',
            borderRadius: '0',
          },
          success: {
            style: {
              borderColor: 'var(--accent)',
              background: 'var(--accent)',
              color: 'var(--accent-foreground)',
            },
            icon: <CheckCircle />,
          },
        }}
      />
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
