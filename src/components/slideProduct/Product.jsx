import { FaStar , FaStarHalfAlt , FaCartArrowDown,FaRegHeart , FaShare} from "react-icons/fa";



function Product() {
  return (
    <div className="product">
      <div className="img-product">
        <img src="https://img.magnific.com/premium-vector/i-phone-15-svg-mockup-icon_1076610-114810.jpg?semt=ais_hybrid&w=740&q=80" alt="" />
      </div>
    <p className="name-product">Lorem ipsum dolor sit, amet consectetur adipisicing elit. Ullam voluptatem ad non?</p>

    <div className="stars">
      <FaStar />
      <FaStar />
      <FaStar />
      <FaStar />
      <FaStarHalfAlt />
    </div>

    <p className="price"><span>$1000</span></p>

    <div className="icons">
      <span><FaCartArrowDown /></span>
      <span><FaRegHeart /></span>
      <span><FaShare /></span>
    </div>

    </div>
  )
}

export default Product