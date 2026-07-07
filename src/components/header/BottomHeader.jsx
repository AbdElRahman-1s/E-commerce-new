import {useState , useEffect} from "react";
import { Link, useLocation} from "react-router-dom";
import { IoMdMenu } from "react-icons/io";
import { MdArrowDropDown } from "react-icons/md";
import { MdArrowDropUp } from "react-icons/md";
import { PiSignInBold } from "react-icons/pi";
import { FaUserPlus } from "react-icons/fa6";
import './header.css';
import axios from "axios";





const navLinks = [
  { title:'Home', link:'/' },
  { title:'About', link:'/about' },
  { title:'Accessories', link:'/accessories' },
  { title:'Blog', link:'/blog' },
  { title:'Contact', link:'/contact' },
]




function BottomHeader() {


  const location = useLocation();

  const [isMenuOpen, setIsMenuOpen] = useState(false);

  const [categories, setCategories] = useState([]);

  const [showCategories, setShowCategories] = useState(false);

  useEffect(() => {
    axios.get('https://dummyjson.com/products/categories').
    then((response) => {
      setCategories(response.data);
    })
  },[]);


  return (
    <div className='bottom-header'>
      <div className="container">
         <nav className="nav">

          <div className="category-nav">
            <div className="category-btn" onClick={() =>{
              setIsMenuOpen(!isMenuOpen)
              setShowCategories(!showCategories)
              }}>
                <IoMdMenu />
                <p>Browse Categories</p>
                {isMenuOpen ? <MdArrowDropUp /> : <MdArrowDropDown />}
            </div>
            <div className={`${showCategories ? 'show-list' : 'hide-list'} `}>
              {categories.map((category,i) => {
                return(
                  <Link key={i} to={category.slug}>{category.name}</Link>
                )
              })}
            </div>
          </div>


          <div className="nav-links">
            {navLinks.map((link, i) => {
              return(
                <li className={location.pathname === link.link ? 'active' : ''} key={i}>
                  <Link key={i} to={link.link}>{link.title}</Link>
                  </li>
              )
            })}
          </div>

         </nav>

         <div className="sign-regs-icon">
          <Link to='/'><PiSignInBold /></Link>
          <Link to='/'><FaUserPlus /></Link>
         </div>
      </div>
    </div>
  )
}

export default BottomHeader