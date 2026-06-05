import { useEffect, useState } from "react"
import axios from "axios"

function useFetch(Url){
     let[products, setProducts] = useState( [] ) 
     let[error, setError] = useState( "" )
     let[isLoading, setIsLoading] = useState( true )

     useEffect( () => {
        let fetchApi = async ()=>{
            try{
                
                let response = await axios.get(Url)
                setProducts(response.data)

                // Fetch method
                /*let response = await fetch(Url)
                if(response.ok){
                    let data = await response.json()
                    setProducts(data)
                }
                else{
                    throw new Error(" Data Not Found ")
                }*/

            }catch(error){
                setError(error.message)
            }finally {
                 setIsLoading(false)
            }
        };

        fetchApi();
     }, [])

     return {products, error, isLoading, setProducts}
}
export default useFetch