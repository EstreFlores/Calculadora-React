import React from 'react'

import estrelogo from '../imagenes/logoESTREDEV.png';
import '../hojas-de-estilo/Logo.css'

const Logo = () => {
  return (
    <div className="estre-logo-container">
      <img src={estrelogo} className="estre-logo" alt="logo" />
    </div>
  )
}

export default Logo