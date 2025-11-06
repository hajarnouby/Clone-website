import React, { Component } from 'react';
import { Link } from 'react-router-dom';
import Nav from '../Components/Nav';
import bg from '../assets/bg1.svg'
const Home = () => {
    return (  
        <body>
            <Nav/>
            <img className='img1' src={bg} alt="" />
                    <Link to="/home/project1">
            <h1>Project</h1>
        </Link>
            <Link to="/home/project2">
            <h1>Project 2</h1>
        </Link> 
        </body>

    );
}
 
export default Home;