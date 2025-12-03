import { StrictMode } from 'react'
import { createRoot } from 'react-dom/client'
import App from './ToDoList.jsx'
import "./ToDoList.css"

createRoot(document.getElementById('root')).render(
  <StrictMode>
    <App />
  </StrictMode>,
)
