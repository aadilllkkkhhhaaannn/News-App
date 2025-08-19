import React, { useContext, useState } from 'react'
import { FaRegSun , FaMoon} from "react-icons/fa";
import ThemeContext from '../context/ThemeContext';


const ThemeButton = () => {

  const {theme , dispatch} = useContext(ThemeContext)

  const changeTheme = () => {

    dispatch({
      type : "CHANGE_THEME"
    })

  }

  return (
    <button className={theme ? 'f btn btn-light text-dark' : 'f btn btn-warning'}
    
    onClick={changeTheme}
    >

  

{theme ? <FaRegSun /> : <FaMoon />}


      
    </button>
  )
}

export default ThemeButton
