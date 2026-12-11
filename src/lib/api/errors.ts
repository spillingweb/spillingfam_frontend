import toast from "react-hot-toast";

export class ValidationError extends Error {
  errors: Record<string, string[]>;
  statusCode = 422;

  constructor(
    message: string,
    errors: Record<string, string[]> = {},
  ) {
    super(message);
    this.name = "ValidationError";
    this.errors = errors;
  }
}

interface ErrorHandlerOptions {
  defaultMessage?: string;
  form?: any;
}

/**
 * Handles API errors with the new error handling pattern:
 * - ValidationError (422): Sets errors on form fields if form provided
 * - Other errors: Shows toast notification
 * 
 * @param error - The error object from the API
 * @param options - Configuration for error handling (defaultMessage and optional form instance)
 */
export function handleApiError(
  error: unknown,
  options: ErrorHandlerOptions = {}
): void {
  const { 
    defaultMessage = "Det oppstod en feil. Prøv igjen.",
    form
  } = options;

  if (error instanceof ValidationError) {
    if (form && typeof form.setFieldMeta === 'function') {
      Object.entries(error.errors).forEach(([field, messages]) => {
        form.setFieldMeta(field, (prev: any) => ({
          ...prev,
          errors: messages,
          errorMap: {
            onSubmit: messages[0],
          },
        }));
      });
      throw error;
    } else {
      toast.error(error.message || "Valideringsfeil");
    }
  } else if (error instanceof Error) {
    // Show toast for non-validation errors
    toast.error(error.message || defaultMessage);
  } else {
    // Unknown error type
    toast.error(defaultMessage);
  }
}
