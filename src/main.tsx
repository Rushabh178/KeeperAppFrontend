import { StrictMode } from 'react'
import { createRoot } from 'react-dom/client'
import './index.css'
import App from './App.tsx'
import { AuthProvider } from './context/AuthContext';
import { BrowserRouter } from 'react-router-dom'
// import { SocketProvider } from './context/SocketProvider.tsx'




createRoot(document.getElementById('root')!).render(
  <StrictMode>
    {/* <SocketProvider> */}

       <AuthProvider>
      <App />
    </AuthProvider>
    {/* </SocketProvider> */}
  </StrictMode>,
)
  