 
 import React from "react"
 
 import './App.css';
 import Navbar from './Navbar';
import Textform from '../Textform';
import { useState } from 'react';
 
  
 
 export default function App(){
  const [mode,setMode]=useState("light")
   const togglemode=()=>{
    if(mode==="light"){
      setMode("dark")
      document.body.style.backgroundColor="#131017ff";
    }
    else{
      setMode("light")
       document.body.style.backgroundColor="white";
        
    }

   }
  return (
    <>
   
  
        <Navbar title="TextUtils" mode={mode} togglemode={togglemode} />

        <div className="container my-3">
          <Textform  heading="Enter your text here" mode={mode} togglemode={togglemode} />
        </div>
      
  
     
     
   </>
   
 )}
