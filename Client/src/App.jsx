import React from 'react'
import Navbar from './Components/Navbar'
import Home from './Pages/Home/Home'
import { Route, Routes } from 'react-router-dom'

const App = () => {
  return (
    <div>
      <Routes>
        <Route path='/' element={<><Navbar/><Home/></>}/>
      </Routes>
    </div>
  )
}

export default App
