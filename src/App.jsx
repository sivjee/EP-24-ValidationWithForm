import { useState } from 'react'
import reactLogo from './assets/react.svg'
import viteLogo from './assets/vite.svg'
import heroImg from './assets/hero.png'
import './App.css'
import Content from './Components/Content'
import Login from './Components/Login'
import Home from './Components/Home'
import {BrowserRouter as Router, Routes, Route, Link} from 'react-router-dom'
import Products from './Components/Products'
import ProductDetails from './Components/ProductDetails'
import ProductList from './Components/ProductList'
import '../node_modules/bootstrap/dist/css/bootstrap.min.css'  
import NavBar from './Components/Navbar'
import NotFound from './Components/NotFound'
import NewProduct from './Components/NewProduct'
import UpdateProduct from './Components/UpdateProduct'
import WishList from './Components/WishList'
import SignUp from './Components/SignUp'

//localStorage.setItem("cart", JSON.stringify([ {id:1} ]))

//let datafromWeb = JSON.parse(localStorage.getItem("cart"))
//console.log( datafromWeb);

//localStorage.removeItem("cart")

if(!localStorage.getItem("cart")){
  localStorage.setItem("cart", JSON.stringify([ ]))
}

function App() {
  let user = "Success"

  return (
    <>      
      <Router>     
        <NavBar/>
        <Routes>
          <Route path = "/" element= { <Home/> } />
          <Route path = "/products" element= {<Products/>}>
            <Route index element= { <ProductList/> } />
            <Route path = "details" element = { <ProductDetails/> } />
            <Route path = "list" element = {<ProductList/>}/>
          </Route>
          <Route path = "/login/:newUser" element= {<Login/>}/>
          <Route path = "/content" element= { <Content/>}/>
          <Route path = "/newProduct" element= { <NewProduct/> }/>
          <Route path = "/update/:id" element = { <UpdateProduct/> } />
          <Route path = "/wishlist" element= { <WishList/> }></Route>
          <Route path = "/signup" element= {<SignUp/> }/>
          <Route path = "*" element = { <NotFound/> }/>
        </Routes>
      </Router>
    </>
  )
}

export default App
