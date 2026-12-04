import { createFileRoute, redirect } from '@tanstack/react-router'
import { getCurrentUser } from '#/lib/auth'
import { Profile } from './-components/Profil'

export const Route = createFileRoute('/profil/')({
  beforeLoad: async ({ location }) => {
    const user = await getCurrentUser()

    if (!user) {
      const redirectTo = `${location.pathname}${location.search}${location.hash}`

      throw redirect({
        to: '/',
        search: {
          redirect: redirectTo,
        },
      })
    }
  },
  component: Profile,
})
