import React from 'react'
import ReactDOM from 'react-dom/client'
import App from './App.jsx'
import Snowfall from './Snowfall.jsx'
import './index.css'

ReactDOM.createRoot(document.getElementById('root')).render(
  <React.StrictMode>
      <Snowfall />
      <App />
  </React.StrictMode>,
)
