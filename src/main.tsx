import { StrictMode } from 'react'
import { createRoot } from 'react-dom/client'
import './index.css'
import App from './App.tsx'
import '../src/assets/fonts.css';

createRoot(document.getElementById('root')!).render(
  <StrictMode>
    <div className='min-h-screen w-full bg-gradient-to-b from-[#F1F8FF] to-[#F8F8F8] '>
    <App />
    </div>
  </StrictMode>,
)
