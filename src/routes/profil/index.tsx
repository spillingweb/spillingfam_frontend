import { createFileRoute, redirect } from '@tanstack/react-router'
import { resolveCurrentUser } from '#/lib/auth'
import { Profile } from './-components/Profil'

export const Route = createFileRoute('/profil/')({
  beforeLoad: async ({ location, context }) => {
    const user = await resolveCurrentUser(context.queryClient)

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
