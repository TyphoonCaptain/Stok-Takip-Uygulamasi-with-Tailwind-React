import React from 'react'
import ReactDOM from 'react-dom/client'
import App from './App'
import './index.css'

// React uygulamasını index.html içerisindeki root elementine bağla.
ReactDOM.createRoot(document.getElementById('root')!).render(
  <React.StrictMode><App /></React.StrictMode>,
)
