import { StrictMode } from 'react'
import { createRoot } from 'react-dom/client'
import './index.css'
import App from './App.jsx'
import PropostaGerador from './PropostaGerador/PropostaGerador.jsx'

createRoot(document.getElementById('root')).render(
  <PropostaGerador />
)
