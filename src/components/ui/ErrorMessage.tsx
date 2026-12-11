const ErrorMessage = ({ message }: { message: string }) => {
  if (!message) return null
  return (
    <p
      className="text-sm text-destructive border-destructive bg-destructive/10 p-3"
      role="alert"
    >
      {message}
    </p>
  )
}

export default ErrorMessage
