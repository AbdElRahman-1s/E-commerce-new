import axios from "axios";
import { useEffect, useState } from "react";
import { useParams } from "react-router-dom";
import { FaStar, FaStarHalfAlt , FaRegHeart, FaShare} from "react-icons/fa";

import './product-details.css'
import { TiShoppingCart } from "react-icons/ti";
import SlideProduct from "../../components/slideProduct/SlideProduct";

function ProductDetails() {

  const { id } = useParams();

  console.log(id);

  const [product, setProduct] = useState(null);
  const [loading, setLoading] = useState(true);
  const [relatedProducts, setRelatedProducts] = useState([]);
  const [loadingRelatedProducts, setLoadingRelatedProducts] = useState(true);


  useEffect(() => {

    const fetchProduct = async () => {
      try {
        const res = await axios.get(`https://dummyjson.com/products/${id}`);
        const data = res.data;
        setProduct(data);


      } catch (error) {
        console.log(error);
      } finally {
        setLoading(false);
      }
    }

    fetchProduct();

  }, [id]);


  useEffect(() => {
    if(!product) return;
    async function getCategory(){
      try{
   const response = await axios.get(`https://dummyjson.com/products/category/${product.category}`);

   setRelatedProducts(response.data.products);
    }catch(error){
      console.log(error);
    }finally{
      setLoadingRelatedProducts(false)
    }

  }
  getCategory();


  },[product?.category]);


  console.log(product);
  console.log(relatedProducts);
  

  if (loading) return <p>Loading...</p>
  if (!product) return <p>Product not found</p>

  return (
    <div>
    <div className="item-details">
      <div className="container">


        <div className="imgs-item">
          <div className="big-img">

            <img id="big-img" src={product.images[0]} alt={product.title} />

          </div>


          <div className="sm-img">
            {
              product.images.map((image, i) => {
                return (
                  <img key={i} src={image} alt="" onClick={() => {document.getElementById('big-img').src = image}} />
                )
              })
            }
          </div>


        </div>


        <div className="details-item">
          <h1 className="name">{product.title}</h1>
          <div className="stars">
            <FaStar />
            <FaStar />
            <FaStar />
            <FaStar />
            <FaStarHalfAlt />
          </div>

          <p className="price">$ {product.price}</p>


          <h5>Availability <span>
            {product.availabilityStatus
            }</span>
          </h5>


          <h5>Brand <span>
            {product.brand
            }</span>
          </h5>

          <p className="description">{product.description}</p>


          <h5 className="stock">
            Hurry Up! Only <span>{product.stock}</span> products left in stock.
          </h5>

          <button className="btn">
            Add to cart <TiShoppingCart />
          </button>


          <div className="icons">
            <span><FaRegHeart /></span>
            <span><FaShare /></span>
          </div>


        </div>





      </div>


    </div>

      {
        loadingRelatedProducts ? (
          <p>Loading...</p>
        ) : (
          <SlideProduct key={product.category} title={product.category.replace('-' , ' ')} data={relatedProducts}/>
        )
      }


    </div>
  )
}

export default ProductDetails