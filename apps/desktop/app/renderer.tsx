import React from 'react'
import ReactDOM from 'react-dom/client'
import appIcon from '@/app/assets/icon.png'
import { WindowContextProvider } from '@/app/window'
import { ErrorBoundary } from '@nexus/ui'
import App from './app'

ReactDOM.createRoot(document.getElementById('app') as HTMLElement).render(
  <React.StrictMode>
    <ErrorBoundary>
      <WindowContextProvider titlebar={{ title: 'Nexus Brain', icon: appIcon }}>
        <App />
      </WindowContextProvider>
    </ErrorBoundary>
  </React.StrictMode>
)
