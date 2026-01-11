import React from 'react'
import loogo from '../images/loogo.jpeg'; 

function Hero() {
    return(
        <section style={heroStyle}>
            <div style={containerStyle}>
                <div style={contentStyle}>
                    <h1 style={headingStyle}>Study to become a global talent</h1>
                    <p style={paragraphStyle}>
                    Learn new tech skills using a world-class curriculum from top industry 
                    experts in an accredited institution.
                    </p>
                    <button style={buttonStyle}>Start now</button>
                </div>
                <div style={imageContainerStyle}>
                    <img src={loogo} alt="Hero Image" style={imageStyle} />
                </div>
            </div>
        </section>
    )
}

const heroStyle = {
  background: '',
  minHeight: '500px',
  display: 'flex',
  alignItems: 'center',
  justifyContent: 'center',
  color: 'white',
  padding: '50px 20px'
};

const containerStyle = {
  display: 'flex',
  alignItems: 'center',
  justifyContent: 'space-between',
  maxWidth: '1200px',
  width: '100%',
  gap: '50px'
};
const contentStyle = {
  flex: '1',
  textAlign: 'left'
};

const headingStyle = {
  fontSize: '48px',
  marginBottom: '20px',
  fontWeight: 'bold',
  color: '#003366'
};

const paragraphStyle = {
  fontSize: '20px',
  marginBottom: '30px',
  lineHeight: '1.6',
  color: '#003366'
};
const buttonStyle = {
  backgroundColor: '#003366',
  color: 'white',
  padding: '15px 40px',
  fontSize: '18px',
  border: 'none',
  borderRadius: '5px',
  cursor: 'pointer',
  fontWeight: 'bold'
};

const imageContainerStyle = {
  flex: '1'
};
const imageStyle = {
  width: '100%',
  height: 'auto',
  borderRadius: '10px'
};

export default Hero