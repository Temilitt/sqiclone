import React from 'react'
import logo2 from '../images/logo2.jpg';
import logo3 from '../images/logo3.jpg'
import logo4 from '../images/logo4.jpg'

function Program() {
    return (
        <section style={sectionStyle}>
            <h1 style={titleStyle}>Start here. Change the world</h1>
            <div style={cardsContainerStyle}>
                <div style={cardStyle}>
                    <img src={logo2} alt="" style={imageStyle} />
                    <h3 style={cardTitleStyle}>National Diploma (ND)</h3>
                    <p style={cardTextStyle}>
                        The National Diploma (ND) offered at SQI College of ICT is a 2 year
                        approved academic program of the National Board for Technical Education (NBTE).
                    </p>
                    <button style={buttonStyle}>Learn More</button>
                </div>
                <div style={cardStyle}>
                    <img src={logo3} alt="" style={imageStyle} />
                    <h3 style={cardTitleStyle}>Professional Diploma Certificate</h3>
                    <p style={cardTextStyle}>
                        The Professional Certificate Program is 1 year practical training with
                        wide range of edge-cutting IT certification courses.
                    </p>
                    <button style={buttonStyle}>Learn More</button>
                </div>
                <div style={cardStyle}>
                    <img
                        src={logo4} alt="" style={imageStyle}
                    />
                    <h3 style={cardTitleStyle}>Certificate Program</h3>
                    <p style={cardTextStyle}>
                        The Certificate Program is a short-term training, 2 weeks to 6 months
                        with a wide range of edge-cutting IT certification courses.
                    </p>
                    <button style={buttonStyle}>Learn More</button>
                </div>
            </div>

        </section>
    )
}

const sectionStyle = {
  padding: '80px 20px',
  backgroundColor: '#f5f5f5',
  textAlign: 'center'
};

const titleStyle = {
  fontSize: '42px',
  marginBottom: '50px',
  color: '#333'
};

const cardsContainerStyle = {
  display: 'flex',
  justifyContent: 'center',
  gap: '30px',
  flexWrap: 'wrap',
  maxWidth: '1200px',
  margin: '0 auto'
};

const cardStyle = {
  backgroundColor: 'white',
  borderRadius: '10px',
  padding: '20px',
  width: '320px',
  boxShadow: '0 4px 6px rgba(0, 0, 0, 0.1)',
  textAlign: 'center'
};

const imageStyle = {
  width: '100%',
  height: '200px',
  objectFit: 'cover',
  borderRadius: '8px',
  marginBottom: '20px'
};

const cardTitleStyle = {
  fontSize: '24px',
  color: '#003366',
  marginBottom: '15px'
};

const cardTextStyle = {
  fontSize: '16px',
  color: '#666',
  lineHeight: '1.6',
  marginBottom: '20px'
};

const buttonStyle = {
  backgroundColor: '#003366',
  color: 'white',
  padding: '12px 30px',
  border: 'none',
  borderRadius: '5px',
  cursor: 'pointer',
  fontSize: '16px',
  fontWeight: 'bold'
};




export default Program