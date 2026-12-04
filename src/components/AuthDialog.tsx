import {
  DialogDescription,
  DialogFooter,
  DialogTitle,
  DialogContent,
  DialogHeader,
  Dialog,
  DialogTrigger,
} from './ui/dialog'
import { useNavigate, useRouter } from '@tanstack/react-router'
import { useState } from 'react'

import { Button } from '@/components/ui/button'
import { login, register, type AuthUser } from '@/lib/auth'
import { LogIn } from 'lucide-react'
import { useAppForm } from '#/hooks/form'
import { revalidateLogic } from '@tanstack/react-form'

interface AuthDialogProps {
  onLoginSuccess: (user: AuthUser) => void
  redirectTo?: string
}

const AuthDialog = ({ onLoginSuccess, redirectTo }: AuthDialogProps) => {
  const [mode, setMode] = useState<'login' | 'register'>('login')
  const [errorMessage, setErrorMessage] = useState<string | null>(null)
  const [dialogOpen, setDialogOpen] = useState(false)

  const navigate = useNavigate()
  const router = useRouter()
  const isRegister = mode === 'register'

  const form = useAppForm({
    defaultValues: {
      name: '',
      email: '',
      password: '',
      passwordConfirmation: '',
      remember: true,
    },
    validationLogic: revalidateLogic({
      mode: 'submit',
      modeAfterSubmission: 'change',
    }),
    onSubmit: async ({ value }) => {
      try {
        if (isRegister) {
          await register({
            name: value.name,
            email: value.email,
            password: value.password,
            password_confirmation: value.passwordConfirmation,
          })
          setMode('login')
        } else {
          const response = await login({
            email: value.email,
            password: value.password,
            remember: value.remember,
          })

          if (!response) {
            setErrorMessage('Feil e-post eller passord')
            return
          }

          onLoginSuccess(response.user)
          setDialogOpen(false)
          await router.invalidate()
          await navigate({ to: redirectTo ?? '/profil' })
        }
        form.reset()
        setErrorMessage(null)
      } catch (error) {
        setErrorMessage(
          error instanceof Error
            ? error.message
            : 'Noe gikk galt under innlogging.',
        )
      }
    },
  })

  return (
    <Dialog open={dialogOpen} onOpenChange={setDialogOpen}>
      <DialogTrigger asChild>
        <Button
          className="hidden md:flex"
          variant="ghost"
        >
          <LogIn className="w-4 h-4" />
          Logg inn
        </Button>
      </DialogTrigger>
      <DialogContent>
        <DialogHeader>
          <DialogTitle>{isRegister ? 'Opprett konto' : 'Logg inn'}</DialogTitle>
          <DialogDescription>
            {isRegister
              ? 'Opprett en bruker så du kan begynne å utforske familiearven.'
              : 'Logg inn for å få tilgang til familiens skattekiste'}
          </DialogDescription>
        </DialogHeader>

        <form
          onSubmit={(e) => {
            e.preventDefault()
            form.handleSubmit()
          }}
          className="space-y-5"
        >
          {/* Name field for registration */}
          {isRegister && (
            <form.AppField
              name="name"
              children={(field) => <field.Input label="Navn" />}
              validators={{
                onDynamic: ({ value }) => {
                  if (!value) {
                    return 'Vennligst oppgi navn'
                  }
                },
              }}
            />
          )}

          {/* Email field */}
          <form.AppField
            name="email"
            children={(field) => (
              <field.Input label="E-post" type="email" autoComplete="email" />
            )}
            validators={{
              onDynamic: ({ value }) => {
                if (!value) {
                  return 'Vennligst oppgi e-post'
                }
                if (!/^[^\s@]+@[^\s@]+\.[^\s@]+$/.test(value)) {
                  return 'Vennligst oppgi en gyldig e-post'
                }
              },
            }}
          />

          {/* Password field */}
          <form.AppField
            name="password"
            children={(field) => (
              <field.Input
                label="Passord"
                type="password"
                autoComplete={isRegister ? 'new-password' : 'current-password'}
                description={
                  isRegister
                    ? 'Passordet må være minst 6 tegn langt og inneholde minst én stor bokstav og ett tall'
                    : undefined
                }
              />
            )}
            validators={{
              onDynamic: ({ value }) => {
                if (!value) {
                  return 'Vennligst oppgi passord'
                }
                if (value.length < 6) {
                  return 'Passordet må være minst 6 tegn langt'
                }
                // Check for strong password
                if (
                  (isRegister && !/[A-Z]/.test(value)) ||
                  (isRegister && !/[0-9]/.test(value))
                ) {
                  return 'Passordet må inneholde minst én stor bokstav og ett tall'
                }
              },
            }}
            listeners={{
              onChange: () => {
                if (isRegister && form.getFieldValue('passwordConfirmation')) {
                  form.validateField('passwordConfirmation', 'change')
                }
              },
            }}
          />

          {/* Password confirmation field for registration */}
          {isRegister && (
            <form.AppField
              name="passwordConfirmation"
              children={(field) => (
                <field.Input
                  label="Bekreft passord"
                  type="password"
                  autoComplete="new-password"
                />
              )}
              validators={{
                onChange: ({ value }) => {
                  if (
                    form.getFieldValue('password') &&
                    value !== form.getFieldValue('password')
                  ) {
                    return 'Passordene må være like'
                  }
                },
                onDynamic: ({ value }) => {
                  if (!value) {
                    return 'Vennligst bekreft passord'
                  }
                },
              }}
            />
          )}

          {/* Remember me checkbox for login */}
          {!isRegister && (
            <form.AppField
              name="remember"
              children={(field) => <field.Checkbox label="Husk meg" />}
            />
          )}

          <Button
            type="submit"
            className="w-full"
            disabled={form.state.isSubmitting}
          >
            {form.state.isSubmitting
              ? 'Sender...'
              : isRegister
                ? 'Opprett konto'
                : 'Logg inn'}
          </Button>

          {errorMessage && (
            <p className="text-sm text-destructive" role="alert">
              {errorMessage}
            </p>
          )}

          <DialogFooter>
            <Button
              type="button"
              variant="ghost"
              className="w-full"
              onClick={() => {
                setMode(isRegister ? 'login' : 'register')
              }}
            >
              {isRegister
                ? 'Har du allerede konto? Logg inn'
                : 'Har du ikke konto? Opprett konto'}
            </Button>
          </DialogFooter>
        </form>
      </DialogContent>
    </Dialog>
  )
}

export default AuthDialog
