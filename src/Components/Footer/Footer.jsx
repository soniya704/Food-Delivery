import React from 'react';
import './Footer.css';
import logo from '../../assets/logo.webp'
//import {assets} from '../../assets/assets'

export const Footer = () => {
    return (
        <div className='footer' id='footer'>
            <div className="footer-content">
                <div className="footer-content-left">
                    <img src={logo} alt='' />
                    <p>Lorem ipsum dolor sit amet, consectetur adipisicing elit. Nostrum necessitatibus, ipsam dicta facere ipsum expedita? Eum, voluptatibus eveniet. Ad perferendis hic deserunt consequatur veniam quis!</p>
                    <div className="footer-social-icons">
                        <i class="fa-brands fa-facebook"></i>       
                        <i class="fa-brands fa-twitter"></i>
                        <i class="fa-brands fa-linkedin"></i>
                    </div>
                </div>
                <div className="footer-content-center">
                    <h2>Company</h2>
                    <ul>
                        <li>Home</li>
                        <li>About us</li>
                        <li>Delivery</li>
                        <li>Privecy policy</li>
                    </ul>

                </div>
                <div className="footer-content-right">
                    <h2>Get In Touch</h2>
                    <ul>
                        <li>+1=212-456-7890</li>
                        <li>Contact@tomato.com</li>
                    </ul>
                </div>
            </div>
            <hr/>
            <p className='footer-copyright'>Copyright 2024 @ Tomato.com - All Right Reserved</p>
        </div>
    )
}
