import React, { Component } from 'react';
import React, { Component } from 'react';
import {useParams, userParams} from 'react-router-dom'
const UX = () => {

    let news ={

        project1:{
            title:"title one",
            content:"badbaidah",
            date:"10-10-2025"
        },
        project2:{
            title:"title two",
            content:"badbaidah",
            date:"10-10-2025"
   
        }
    };
    let {id} = useParams();
    console.log(id);
    return ( 
        <h1>subnews</h1>
     );
}
 
export default UX;