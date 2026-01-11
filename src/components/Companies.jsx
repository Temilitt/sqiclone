import React from 'react';

function Companies() {
  return (
    <section style={sectionStyle}>
      <h2 style={titleStyle}>Our alumni work at world-class companies around the world including</h2>
      
      <div style={logosContainerStyle}>
        <img src="https://edu.sqi.ng/wp-content/uploads/2023/03/google.png" alt="Google" style={logoStyle} />
        <img src="https://edu.sqi.ng/wp-content/uploads/2023/03/Interswitch.png" alt="Interswitch" style={logoStyle} />
        <img src="https://edu.sqi.ng/wp-content/uploads/2023/03/Andela-log-landscape-blue-400px.png" alt="Andela" style={logoStyle} />
        <img src="https://edu.sqi.ng/wp-content/uploads/2023/03/Microsoft_logo.png" alt="Microsoft" style={logoStyle} />
        <img src="https://edu.sqi.ng/wp-content/uploads/2023/03/Paystack.png" alt="Paystack" style={logoStyle} />
        <img src="https://edu.sqi.ng/wp-content/uploads/2023/03/brewery.png" alt="Brewery" style={logoStyle} />
        <img src="https://edu.sqi.ng/wp-content/uploads/2023/03/Wema-Bank-Logo.png" alt="Wema Bank" style={logoStyle} />
        <img src="https://edu.sqi.ng/wp-content/uploads/2023/03/clan-logo.png" alt="Clan" style={logoStyle} />
        <img src="https://edu.sqi.ng/wp-content/uploads/2023/03/edozzier.png" alt="Edozzier" style={logoStyle} />
        <img src="https://edu.sqi.ng/wp-content/uploads/2023/03/moneymie.png" alt="Moneymie" style={logoStyle} />
        <img src="https://edu.sqi.ng/wp-content/uploads/2023/03/Nigerian_Army.png" alt="Nigerian Army" style={logoStyle} />
        <img src="https://edu.sqi.ng/wp-content/uploads/2023/03/aella-credit.png" alt="Aella Credit" style={logoStyle} />
      </div>
    </section>
  );
}

const sectionStyle = {
  padding: '80px 20px',
  backgroundColor: '#f9f9f9',
  textAlign: 'center'
};

const titleStyle = {
  fontSize: '32px',
  marginBottom: '50px',
  color: '#333',
  maxWidth: '900px',
  margin: '0 auto 50px'
};

const logosContainerStyle = {
  display: 'flex',
  justifyContent: 'center',
  alignItems: 'center',
  flexWrap: 'wrap',
  gap: '40px',
  maxWidth: '1200px',
  margin: '0 auto'
};

const logoStyle = {
  height: '60px',
  width: 'auto',
  objectFit: 'contain',
  filter: 'grayscale(100%)',
  opacity: '0.7',
  transition: 'all 0.3s ease'
};

export default Companies;