import {
  DialogDescription,
  DialogFooter,
  DialogTitle,
  DialogContent,
  DialogHeader,
  Dialog,
  DialogTrigger,
} from '@/components/ui/dialog'
import { useNavigate, useRouter } from '@tanstack/react-router'
import { useState } from 'react'
import { useQueryClient } from '@tanstack/react-query'

import { Button } from '@/components/ui/button'
import { authKeys, login, register } from '@/lib/auth'
import { useAppForm } from '#/hooks/form'
import { revalidateLogic } from '@tanstack/react-form'
import toast from 'react-hot-toast'
import ErrorMessage from '#/components/ui/ErrorMessage'
import { Eye, EyeOff } from 'lucide-react'

interface AuthDialogProps {
  redirectTo?: string
}

const AuthDialog = ({ redirectTo }: AuthDialogProps) => {
  const [mode, setMode] = useState<'login' | 'register'>('login')
  const [errorMessage, setErrorMessage] = useState<string | null>(null)
  const [successMessage, setSuccessMessage] = useState<string | null>(null)
  const [dialogOpen, setDialogOpen] = useState(false)
  const [showPassword, setShowPassword] = useState(false)

  const navigate = useNavigate()
  const router = useRouter()
  const queryClient = useQueryClient()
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
          setSuccessMessage('Registrering vellykket! Logg inn for å fortsette.')
          setMode('login')
        } else {
          const response = await login({
            email: value.email,
            password: value.password,
            remember: value.remember,
          })

          if (!response) {
            setErrorMessage(
              'Vi har problemer med å få kontakt med serveren, prøv igjen senere.',
            )
            return
          }

          setDialogOpen(false)
          toast.success('Innlogging vellykket!', { position: 'bottom-right' })
          queryClient.setQueryData(authKeys.user(), response.user)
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

  const handleDialogOpenAndClose = () => {
    if (dialogOpen) {
      setDialogOpen(false)
      setErrorMessage(null)
      setSuccessMessage(null)
      form.reset()
    } else {
      setDialogOpen(true)
    }
  }

  return (
    <Dialog open={dialogOpen} onOpenChange={handleDialogOpenAndClose}>
      <DialogTrigger asChild>
        <Button className="group w-fit h-15 text-lg px-10" size="lg">
          Logg inn
          <span className="ml-2 group-hover:translate-x-1 transition-transform duration-200">
            →
          </span>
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
          {successMessage && (
            <p className="text-accent p-3 border bg-accent/10">
              {successMessage}
            </p>
          )}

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
                type={showPassword ? 'text' : 'password'}
                autoComplete={isRegister ? 'new-password' : 'current-password'}
                description={
                  isRegister
                    ? 'Passordet må være minst 6 tegn langt og inneholde minst én stor bokstav og ett tall'
                    : undefined
                }
                addon={
                  <Button
                    variant="ghost"
                    type="button"
                    onClick={() => setShowPassword(!showPassword)}
                    size="icon-sm"
                    title={showPassword ? 'Skjul passord' : 'Vis passord'}
                    aria-label={showPassword ? 'Skjul passord' : 'Vis passord'}
                  >
                    {showPassword ? <EyeOff size={16} /> : <Eye size={16} />}
                  </Button>
                }
                addonPosition="end"
              />
            )}
            validators={{
              onDynamic: ({ value }) => {
                if (!value) {
                  return 'Vennligst oppgi passord'
                }
                if (!isRegister) return
                if (value.length < 6) {
                  return 'Passordet må være minst 6 tegn langt'
                }
                // Check for strong password
                if (!/[A-Z]/.test(value) || !/[0-9]/.test(value)) {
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

          {errorMessage && <ErrorMessage message={errorMessage} />}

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

          <DialogFooter>
            <Button
              type="button"
              variant="ghost"
              className="w-full"
              onClick={() => {
                setMode(isRegister ? 'login' : 'register')
                setErrorMessage('')
                setSuccessMessage('')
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
