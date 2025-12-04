import React from 'react'
import Navbar from './components/Navbar'
import Create from './components/create'
import Read from './components/Read'
import Update from './components/Update'
import{BrowserRouter,Routes,Route}from "react-router-dom"

const App = () => {
  return (

  <BrowserRouter>
 
  <Navbar/>
  <Routes>
    <Route  exact path='/' element={<Create/>}/>
    <Route   path='/all' element={<Read/>}/>
    <Route   path='/:id' element={<Update/>}/>
  </Routes>

  </BrowserRouter>
 
  )
}

export default App