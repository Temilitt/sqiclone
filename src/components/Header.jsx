import React from 'react'
import logo from '../images/logo.jpg'; 

function Header() {
    return(
        <header style={headerStyle}>
            <div style={logoStyle}>
                <img src={logo} alt="SQI Logo" style={logoImgStyle} />
            </div>
            <nav style={navStyle}>
                    <a href="#about" style={linkStyle}>About</a>
                    <a href="#programmes" style={linkStyle}>Programmes</a>
                    <a href="#admissions" style={linkStyle}>Admissions</a>
                    <a href="#e-portal" style={linkStyle}>E-Portal</a>
                    <a href="#sqi scholarship" style={linkStyle}>SQI scholarship</a>
                    <a href="#news" style={linkStyle}>News</a>
                    <a href="#contact" style={linkStyle}>Contact</a>
            </nav>
        </header>
    )
}

const headerStyle = {
  display: 'flex',
  justifyContent: 'space-between',
  alignItems: 'center',
  padding: '20px 50px',
  backgroundColor: '#003366',
  color: 'white',
  position: 'fixed',    
  top: 0,               
  left: 0,              
  right: 0,            
  zIndex: 1000
};
const logoImgStyle = {
  height: '50px', 
  width: 'auto'
}
const logoStyle = {
  display: 'flex',
  alignItems: 'center'
}
const navStyle = {
  display: 'flex',
  gap: '30px'
}

const linkStyle = {
  color: 'white',
  textDecoration: 'none',
  fontSize: '16px'
}

export default Header