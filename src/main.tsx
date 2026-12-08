import ReactDOM from 'react-dom/client'
import App from './App'
import { StrictMode } from 'react'

const rootElement = document.getElementById('app')!

if (!rootElement.innerHTML) {
  const root = ReactDOM.createRoot(rootElement)
  root.render(<StrictMode><App /></StrictMode>)
}
