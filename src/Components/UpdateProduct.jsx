import React, { useEffect, useState } from 'react'
import {Button, Grid, Paper, TextField, Typography} from '@mui/material'
import { useNavigate, useParams } from 'react-router-dom'
import axios from 'axios'

const UpdateProduct = () => {
 let paperstyle = {
        width: 400,
        margin: "20px auto",
        padding: "20px"
    }

       
     let[updateProduct, setUpdateProduct] = useState(null)
    let {id} = useParams()
    let navigate = useNavigate()

    useEffect( ()=>{
        axios.get(`http://localhost:5000/products/${id}`)
        .then (res => setUpdateProduct(res.data))
    }, [])

    let handleChange = ((e)=> {   

        let {value, name} = e.target
        console.log(value, name);
        
        // rating.rate & rating.count field 
        let fieldName = name.split("rating.")[1]

        if(name.includes("rating.")){

            setUpdateProduct({
                ...updateProduct,
                rating:{
                    ...updateProduct.rating,
                    [fieldName] : value
                }
            })

        }else{
            setUpdateProduct({
                ...updateProduct,
                [name] : value
            })
        }        
    })

    let handleUpdate = ((e) =>{
        e.preventDefault()

        fetch(`http://localhost:5000/products/${id}`, {
            method: "PUT",
            headers: {
                "Content-Type" : "application/json"
            },
            body : JSON.stringify (updateProduct)
        })
        .then(() => {
            alert("Data added Successfully")
            navigate("/products")
        })
    })


if(updateProduct!== null){
     return (
    <Paper elevation={20} style={paperstyle}>

        <Typography variant='h5'>Update Product</Typography>     
        <Grid component="form" style = {{display:"grid", gap:"30px"}} onSubmit={handleUpdate}>
            <TextField name="title" value = {updateProduct.title} label="Title" variant="outlined" fullWidth onChange={handleChange}/>
            <TextField name="category" value={updateProduct.category} label="Category" variant="outlined" fullWidth onChange={handleChange}/>
            <Grid container spacing={2}>
                <Grid size={6}>
                     <TextField name="rating.rate" value = {updateProduct.rating.rate} tyep = "number" label="Rate" variant="outlined" onChange={handleChange} />                     
                </Grid>
                 <Grid size={6}>
                     <TextField name="rating.count" value={updateProduct.rating.count} tyep = "number" label="Count" variant="outlined" onChange={handleChange} />                     
                </Grid>
            </Grid>
            <Button type= "submit" variant="contained" fullWidth>Update</Button>
        </Grid>

    </Paper>
  )
}else{
    <div>Loading.....</div>
}
 
}


export default UpdateProduct
