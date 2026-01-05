/**
 * Main Entry Point
 * ================
 * 
 * This is where React starts rendering our application.
 * 
 * ReactDOM.createRoot - Creates a React root for rendering
 * .render() - Renders our App component into the DOM
 * 
 * The 'root' element is defined in index.html
 */
import React from 'react'
import ReactDOM from 'react-dom/client'
import App from './App'

// Find the root element and create a React root
const root = ReactDOM.createRoot(document.getElementById('root'))

// Render our App component
root.render(
  <React.StrictMode>
    <App />
  </React.StrictMode>
)
