import React, { useContext, useState } from 'react';
import './Navbar.css';
import logo from '../../assets/logo.webp';
import { Link } from 'react-router';
import { StoreContext } from '../../Context/StoreContext';


export const Navbar = ({setShowLogin}) => {

  const [menu, setMenu] = useState('menu')

  const {getTotalCartAmount} = useContext(StoreContext);
  return (
    <div className='navbar'>
       <Link to='/'><img src={logo} alt='' className='logo'/></Link> 
        <ul className='navbar-menu'>
          <Link to='/' onClick={()=>setMenu('home')} className={menu === 'home' ? 'active' : ''}>
          Home</Link>
          <a href='#explore-menu' onClick={()=>setMenu('menu')} className={menu === 'menu' ? 'active' : ''}>Menu</a>
          <a href='#app-download' onClick={()=>setMenu('mobile-app')} className={menu === 'mobile-app' ? 'active' : ''}>Mobile-app</a>
          <a href='#footer' onClick={()=>setMenu('contact-us')} className={menu === 'contact-us' ? 'active' : ''}>Contact Us</a>
        </ul>
        <div className="navbar-right">
          <i className="fa-solid fa-magnifying-glass"></i>
          <div className="navbar-search-icon">
            <Link to='/cart'><i className="fa-solid fa-basket-shopping"></i></Link>
            <div className={getTotalCartAmount()===0 ? '' : 'dot'}></div>    
          </div>
          <button onClick={() => setShowLogin(true)}>Sign in</button>

        </div>
    </div>
  )
}
