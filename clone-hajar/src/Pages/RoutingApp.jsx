import React, { Component } from 'react';
import {BrowserRouter,Routes,Route} from 'react-router-dom'
import Home from './Home';
import Error from './Error';
import UX from './UX';
const Rout = () => {
    return ( 
        <>
                <BrowserRouter>
            <Routes>
                <Route path="/" element={<Home />} />
                <Route path='/home/:id' element={<UX/>}/>
                <Route path="*" element={<Error />} />
            </Routes>
        </BrowserRouter>
        </>
     );
}
 
export default Rout;