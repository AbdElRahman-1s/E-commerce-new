import { FaStar , FaStarHalfAlt , FaCartArrowDown,FaRegHeart , FaShare} from "react-icons/fa";



function Product({item}) {
  console.log(item);
  
  
  return (
    <div className="product">
      <div className="img-product">
        <img src={item.images[0]} alt="" />
      </div>
    <p className="name-product">{item.title}</p>

    <div className="stars">
      <FaStar />
      <FaStar />
      <FaStar />
      <FaStar />
      <FaStarHalfAlt />
    </div>

    <p className="price"><span>${item.price}</span></p>

    <div className="icons">
      <span><FaCartArrowDown /></span>
      <span><FaRegHeart /></span>
      <span><FaShare /></span>
    </div>

    </div>
  )
}

export default Product