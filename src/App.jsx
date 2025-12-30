import React, { Suspense } from 'react'
import { Scene } from './Scene'
import './App.css'

function App() {
  return (
    <div className="container">
      <header className="header">
        <div className="logo">MOI</div>
        <nav>
          <span>COLLECTION</span>
          <span>ABOUT</span>
        </nav>
      </header>
      <Suspense fallback={<div className="loading">Loading...</div>}>
        <Scene />
      </Suspense>
    </div>
  )
}

export default App
