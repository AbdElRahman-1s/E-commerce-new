import axios from "axios";
import { useEffect, useState } from "react";
import { useParams } from "react-router-dom";

function ProductDetails() {

   const {id} = useParams();

  console.log(id);

  const [product , setProduct] = useState(null);
  const [loading , setLoading] = useState(true);

  
  useEffect(() => {

    const fetchProduct = async () => {
      try{
        const res = await axios.get(`https://dummyjson.com/products/${id}`);
        const data = res.data;
        setProduct(data);
        setLoading(false);

      }catch(error){
        console.log(error);
      }
    }

    fetchProduct();

  },[id]);


  console.log(product);
  

  if(loading) return <p>Loading...</p>
  if(!product) return <p>Product not found</p>

  return (
    <div>

      <h2>{product.title}</h2>

    </div>
  )
}

export default ProductDetails