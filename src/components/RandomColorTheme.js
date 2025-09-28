import React, { useState } from 'react';

function RandomColorTheme() {

  const [theme, setTheme] = useState({
    backgroundColor: '#ffffff',
    color: '#000000',
  })



  const generateRandomColor = () =>{
    const letters = '0123456789ABCDEF'
    let color ='#'
    for(let i = 0;i<6;i++){
      color += letters[Math.floor(Math.random() * 16)]
    }
    return color
  }


  const changeTheme = () =>{
    const newBackgroundColor = generateRandomColor()
    const newTextColor = generateRandomColor()
    setTheme({
      backgroundColor:newBackgroundColor,
      color: newTextColor
    })
  }


  return (
    <div style={{ backgroundColor: theme.backgroundColor, color: theme.color, minHeight: '100vh' }}>
      <div style={{ padding: '20px', textAlign: 'center' }}>
        <h1>Welcome to the Random Color Theme Generator!</h1>
        <button onClick={changeTheme} style={{ padding: '10px 20px', fontSize: '16px', cursor: 'pointer',borderRadius: '20px' }}>
          Change Theme
        </button>
      </div>
    </div>
  );
}

export default RandomColorTheme;
