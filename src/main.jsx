import { StrictMode } from 'react'
import { createRoot } from 'react-dom/client'
import TravelPlanner from './TravelPlanner.jsx'

createRoot(document.getElementById('root')).render(
  <StrictMode>
    <TravelPlanner />
  </StrictMode>,
)
