import {Link} from 'react-router-dom'
import { FaSearch } from "react-icons/fa";
import { FaRegHeart } from "react-icons/fa";
import { TiShoppingCart } from "react-icons/ti";
import logo from '../../img/logome.png'
import './header.css'


function TopHeader() {
  return (
    <div className='top-header'>
      <div className="container">
        <Link className="logo" to="/"><img src={logo} alt="logo" /></Link>

        <form className='search-box'>
          <input type="text" name="search" id="search" placeholder="Search for products"/>
          <button type="submit"><FaSearch /></button>
        </form>

        <div className="header-icons">
          <div className="icon">
              <FaRegHeart />
              <span className='count'>0</span>
          </div>
          <div className="icon">
              <TiShoppingCart />
              <span className='count'>0</span>
          </div>
        </div>
      </div>
    </div>
  )
}

export default TopHeader