import React, { useEffect, useState } from 'react'
import Button from 'react-bootstrap/Button';
import Card from 'react-bootstrap/Card';
import {LifeLine} from 'react-loading-indicators'
import useFetch from './custom-hook/useFetch';
import { FaShoppingCart } from "react-icons/fa";
import { FaUserEdit } from "react-icons/fa";
import { MdDelete } from "react-icons/md";
import { useNavigate } from 'react-router-dom';
import axios from 'axios';
import Swal from 'sweetalert2'
import {useDispatch, useSelector} from 'react-redux'
import {addItem} from "../store/cartSlice"

const ProductList = () => {
let {products, error, isLoading, setProducts} = useFetch("http://localhost:5000/products")
let navigate = useNavigate()

let handleDelete = (id ) => {
  
  /*axios.delete(`http://localhost:5000/products/${id}`)
  .then( () =>{
      Swal.fire({
      title: "Are you sure?",
      text: "You won't be able to revert this!",
      icon: "warning",
      showCancelButton: true,
      confirmButtonColor: "#3085d6",
      cancelButtonColor: "#d33",
      confirmButtonText: "Yes, delete it!"
    }).then((result) => {
      if (result.isConfirmed) Swal.fire({
        title: "Deleted!",
        text: "Your file has been deleted.",
        icon: "success"
      });     
       let newProductList = products.filter( (product ) => product.id!== id )
       setProducts(newProductList)
    });   
  });*/

  const swalWithBootstrapButtons = Swal.mixin({
  customClass: {
    confirmButton: "btn btn-success",
    cancelButton: "btn btn-danger"
  },
  buttonsStyling: false
});
swalWithBootstrapButtons.fire({
  title: "Are you sure?",
  text: "You won't be able to revert this!",
  icon: "warning",
  showCancelButton: true,
  confirmButtonText: "Yes, delete it!",
  cancelButtonText: "No, cancel!",
  reverseButtons: true
}).then((result) => {
  if (result.isConfirmed) {
    axios.delete(`http://localhost:5000/products/${id}`),
    swalWithBootstrapButtons.fire({
    title: "Deleted!",
    text: "Your file has been deleted.",
    icon: "success"
  });
  let newProductList = products.filter( (product ) => product.id!== id )
  setProducts(newProductList)
}
  else if (result.dismiss === Swal.DismissReason.cancel) swalWithBootstrapButtons.fire({
    title: "Cancelled",
    text: "Your imaginary file is safe :)",
    icon: "error"
  });
});

  
}

let dispatch = useDispatch()

let cartState = useSelector( (state) => { return state.cart })


let addItemToCart = (product)=> {

    let checkProduct = cartState.some(cartProduct => cartProduct.id === product.id)
    console.log(checkProduct);
    
    if(!checkProduct){
      dispatch(addItem ( product ) )
      alert("Prodcut Added Successfully ")
    }else{
      alert("Prodcut Already Added ")
    }
}

  if(isLoading){
    return (
      <div>
        <center>
        <LifeLine color="#32cd32" size="medium" text="Loading" textColor="" />
       </center>
      </div>
    )
  }
  else{
     return (     
    <div>
      <article>        
        <Button onClick={ () => {navigate("/newProduct") } }>Add New Product</Button>
      </article>
      <h1>ProductList</h1>
      {
       products.length  !== 0 && (
         <section className='products'>
        {

          products.map((product) => (
             <Card key = {product.id} style={{ width: '18rem' }} className='product'>
              
              <center>
              <Card.Img variant="top" src={product.image} style={{ height:'12rem', width: '9rem' }}/>
              </center>

                <Card.Body>
                  <Card.Title>{product.title}</Card.Title>
                  <Card.Text>
                     {product.price}
                  </Card.Text>
                  <Button variant="primary" onClick={() => addItemToCart(product) }><FaShoppingCart />{""}</Button>
                  <Button variant="secondary" onClick={ () => { navigate (`/update/${product.id}` ) }}><FaUserEdit />{""}</Button>
                  <Button variant="danger" onClick={ () => {handleDelete(product.id)} }><MdDelete /></Button>
                </Card.Body>

                <Card.Footer style={{display: "flex", justifyContent: "space-evenly", alignItems : "center"}}>
                 
                </Card.Footer>
              </Card>          
            )) 
        }
      </section>
      )}
     
      {
        error && <p>{error}</p>
      }
    </div>
  )
  }
 
}

export default ProductList
