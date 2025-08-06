import React from 'react'
import { Route, Routes } from 'react-router-dom'
import About from './About'
// import Blog from './Blog'
import Contac from './Contac'
// import Services from './Services'
import Cars from './Cars'
import Movies from './Movies'
function Routing() {
  return (
 <Routes>
    <Route path="/about" Component={About}/>
    <Route path="/blog" Component={Cars}/>
    <Route path="/contact" Component={Contac}/>
    <Route path="/Services" Component={Movies}/>
 </Routes>

 
  )
}

export default Routing
