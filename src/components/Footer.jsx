import React from 'react';

function Footer() {
  return (
    <footer style={footerStyle}>
      <div style={containerStyle}>
        {/* About Section */}
        <div style={columnStyle}>
          <h3 style={headingStyle}>Hello, we're SQI College of ICT</h3>
          <p style={textStyle}>We provide and lead others in quality ICT education.</p>
          
          <div style={socialLinksStyle}>
            <a href="#" style={socialIconStyle}></a>
            <a href="#" style={socialIconStyle}></a>
            <a href="#" style={socialIconStyle}></a>
            <a href="#" style={socialIconStyle}></a>
            <a href="#" style={socialIconStyle}></a>
          </div>

          <div style={emailSectionStyle}>
            <h4 style={subHeadingStyle}>Send us a mail</h4>
            <p style={emailStyle}>enquiry@sqi.edu.ng</p>
            <p style={emailStyle}>admissions@sqi.edu.ng</p>
            <p style={emailStyle}>rector@sqi.edu.ng</p>
          </div>
        </div>

        {/* Quick Links */}
        <div style={columnStyle}>
          <h4 style={subHeadingStyle}>Quick Links</h4>
          <ul style={listStyle}>
            <li style={listItemStyle}><a href="#" style={linkStyle}>Application Portal</a></li>
            <li style={listItemStyle}><a href="#" style={linkStyle}>Student Portal</a></li>
            <li style={listItemStyle}><a href="#" style={linkStyle}>Professional Courses</a></li>
            <li style={listItemStyle}><a href="#" style={linkStyle}>NID Courses</a></li>
            <li style={listItemStyle}><a href="#" style={linkStyle}>Campus Info</a></li>
            <li style={listItemStyle}><a href="#" style={linkStyle}>SQI Scholarship</a></li>
          </ul>
        </div>

        {/* Ogbomoso Campus */}
        <div style={columnStyle}>
          <h4 style={subHeadingStyle}>Ogbomoso</h4>
          <p style={textStyle}>
            Old Ilorin Road,<br />
            Opposite Yoaco Filling Station,<br />
            Yoaco, Ogbomoso.
          </p>
          <p style={phoneStyle}>0906 281 9991, 0906 281 9993</p>
        </div>

        {/* Ibadan Campus */}
        <div style={columnStyle}>
          <h4 style={subHeadingStyle}>Ibadan</h4>
          <p style={textStyle}>
            First Floor, H25 Heritage Mall,<br />
            Opposite Central Bank of Nigeria,<br />
            Dugbe, Ibadan.
          </p>
          <p style={phoneStyle}>0906 281 9994</p>
        </div>
      </div>

      {/* Copyright */}
      <div style={copyrightStyle}>
        <p>Copyright © 2026 | SQI ICT Consultants. All Rights Reserved.</p>
      </div>
    </footer>
  );
}

const footerStyle = {
  backgroundColor: '#003366',
  color: 'white',
  padding: '60px 20px 20px'
};

const containerStyle = {
  display: 'flex',
  justifyContent: 'space-between',
  maxWidth: '1200px',
  margin: '0 auto',
  flexWrap: 'wrap',
  gap: '40px'
};

const columnStyle = {
  flex: '1',
  minWidth: '200px'
};

const headingStyle = {
  fontSize: '20px',
  marginBottom: '15px',
  fontWeight: 'bold'
};

const subHeadingStyle = {
  fontSize: '18px',
  marginBottom: '15px',
  fontWeight: 'bold',
  color: '#ffd700'
};

const textStyle = {
  fontSize: '14px',
  lineHeight: '1.8',
  color: '#ddd',
  marginBottom: '10px'
};

const socialLinksStyle = {
  display: 'flex',
  gap: '15px',
  marginTop: '20px',
  marginBottom: '30px'
};

const socialIconStyle = {
  fontSize: '24px',
  textDecoration: 'none'
};

const emailSectionStyle = {
  marginTop: '20px'
};

const emailStyle = {
  fontSize: '14px',
  color: '#4fc3f7',
  marginBottom: '5px'
};

const listStyle = {
  listStyle: 'none',
  padding: 0,
  margin: 0

};

const listItemStyle = {
  marginBottom: '10px'
};

const linkStyle = {
  color: '#ddd',
  textDecoration: 'none',
  fontSize: '14px'
};

const phoneStyle = {
  fontSize: '14px',
  color: '#4fc3f7',
  fontWeight: 'bold',
  marginTop: '10px'
};

const copyrightStyle = {
  textAlign: 'center',
  marginTop: '40px',
  paddingTop: '20px',
  borderTop: '1px solid #555',
  fontSize: '14px',
  color: '#aaa'
};

export default Footer;