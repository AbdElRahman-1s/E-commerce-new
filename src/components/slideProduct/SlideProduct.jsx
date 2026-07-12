import Product from './Product'
import './slide-product.css'
import { Swiper, SwiperSlide } from 'swiper/react';
// Import Swiper styles
import 'swiper/css';
import 'swiper/css/navigation';

import { Navigation, Autoplay} from 'swiper/modules';

function SlideProduct({title,data}) {
  return (
    <div className='slide-products slide'>
      <div className="container">
        <div className="top-slide">
          <h2>{title}</h2>
          <p>Lorem ipsum dolor, sit amet consectetur adipisicing elit. Dolor, laudantium.</p>
        </div>

        <Swiper
          loop={true}
          autoplay={{
            delay: 2500,
            disableOnInteraction: false,
          }}
          slidesPerView={5}
          navigation={true}
          modules={[Navigation, Autoplay]}
          className="mySwiper">
            {data.map((item,i) => {
              return(
              <SwiperSlide> <Product key={i} item={item} /> </SwiperSlide>
              )
            })}
        </Swiper>


      </div>
    </div>
  )
}

export default SlideProduct