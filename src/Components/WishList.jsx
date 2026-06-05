import React from 'react'
import { useDispatch, useSelector } from 'react-redux'
import Button from 'react-bootstrap/Button';
import Card from 'react-bootstrap/Card';
import { FaShoppingCart } from "react-icons/fa";
import { FaUserEdit } from "react-icons/fa";
import { MdDelete } from "react-icons/md";
import { removeItem } from '../store/cartSlice';

const WishList = () => {
let carProducts = useSelector( (state) => {
    return state.cart 
})



let dispatch = useDispatch()
let handleDelete = (reduxItemId) => {
    dispatch( removeItem( reduxItemId))
}

  return (
     <div>      
      {
       carProducts.length  !== 0 ? (
         <section className='products'>
        {
          carProducts.map((product) => (
             <Card key = {product.id} style={{ width: '18rem' }} className='product'>
              
              <center>
              <Card.Img variant="top" src={product.image} style={{ height:'12rem', width: '9rem' }}/>
              </center>

                <Card.Body>
                  <Card.Title>{product.title}</Card.Title>
                  <Card.Text>
                     {product.price}
                  </Card.Text>                
                  <Button variant="danger" onClick={ () => {handleDelete(product.id)} }><MdDelete /></Button>
                </Card.Body>

                <Card.Footer style={{display: "flex", justifyContent: "space-evenly", alignItems : "center"}}>
                 
                </Card.Footer>
              </Card>          
            )) 
        }
      </section>
      ) : 
      <h1>Please purchase something</h1>
      }
     
    
    </div>
  )
}

export default WishList
