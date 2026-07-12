import { useEffect, useState } from 'react'
import HeroSlider from '../../components/HeroSlider'
import SlideProduct from '../../components/slideProduct/SlideProduct'
import './home.css'
import axios from 'axios'


const categories = [
  'smartphones',
  'mobile-accessories',
  'laptops',
  'tablets',
  'sports-accessories',
  'sunglasses'
]





function Home() {

  const [products, setProducts] = useState({});
  const [loading, setLoading] = useState(true);

  useEffect(() => {
    const fetchProducts = async () => {
      try {
        const results = await Promise.all(
          categories.map(async (category) => {
            const res = await axios.get(`https://dummyjson.com/products/category/${category}`);
            const data = res.data;
            return { [category]: data.products };
          })
        )

        const productsData = Object.assign({}, ...results);
        setProducts(productsData);


      } catch (error) {
        console.error('Error Fetching!', error);
      } finally {
        setLoading(false);
      }
    }

    fetchProducts();

  }, [])



  return (
    <div>
      <HeroSlider />

      {loading ? (
        <p>Loading...</p>
      ) 
      : (categories.map((category) => {
          return (
            <SlideProduct key={category} data={products[category]} title={category.replace('-' , ' ')} />
          )
        }))}


    </div>
  )
}

export default Home