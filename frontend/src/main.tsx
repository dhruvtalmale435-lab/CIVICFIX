import React from 'react'
import ReactDOM from 'react-dom/client'
import { BrowserRouter } from 'react-router-dom'
import { AuthProvider } from './context/AuthContext'
import { IssuesProvider } from './context/IssuesContext'
import { AppRouter } from './router'
import './index.css'

ReactDOM.createRoot(document.getElementById('root')!).render(
  <React.StrictMode>
    <BrowserRouter basename={import.meta.env.BASE_URL}>
      <AuthProvider>
        <IssuesProvider>
          <AppRouter />
        </IssuesProvider>
      </AuthProvider>
    </BrowserRouter>
  </React.StrictMode>,
)
