import '../index.css'
import React from 'react';
import { useState } from "react";



function ToggleTextApp(){
    const  [isOn , setIsOn] = useState(0)

    const stickers =["😊", "😎","🌝", "🥳", "😭","🎉"]

    const nextSticker = () =>{
      setIsOn((prev) => (prev + 1) % stickers.length)
    }

    return(

        <>
        <h1 className='img'>{stickers[isOn]}</h1>
        <button className='Btn' onClick={nextSticker}>NEXT...</button>
        
        </>
    )
}

export   default ToggleTextApp