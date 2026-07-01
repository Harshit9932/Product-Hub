import React from 'react'
import { Routes, Route } from 'react-router-dom'
import Home from './Home'
import AddProduct from './AddProduct'
import EditProduct from './EditProduct'

const AppRoutes = () => {
  return (
     <div className='mt-20'>
    <Routes >
      <Route path='/' element = {<Home/>}></Route>
      <Route path='/addProduct' element= {<AddProduct/>}></Route>
      <Route path='/editProduct/:id' element={<EditProduct/>}></Route>
    </Routes>
    </div>
  )
}

export default AppRoutes
