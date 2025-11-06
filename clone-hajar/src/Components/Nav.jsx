import React, { Component } from 'react';
import "./Nav.css"
import logo from "../assets/logo.svg"
const Nav = () => {
    return ( 
        <nav>
            <img src={logo} alt="logo"/>
            <button>Contact Us</button>
\        </nav>
     );
}
 
export default Nav;