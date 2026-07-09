import Product from './Product'
import './slide-product.css'
function SlideProduct() {
  return (
    <div className='slide-products slide'>
      <div className="container">
        <div className="top-slide">
          <h2>Lorem ipsum dolor</h2>
          <p>Lorem ipsum dolor, sit amet consectetur adipisicing elit. Dolor, laudantium.</p>
        </div>

        <Product />

      </div>
    </div>
  )
}

export default SlideProduct