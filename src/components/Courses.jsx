import React from 'react';
import logo5 from '../images/logo5.jpg';
import logo6 from '../images/logo6.jpg'
import logo7 from '../images/logo7.jpg'
import logo8 from '../images/logo8.jpg'

function Courses() {
  return (
    <section style={sectionStyle}>
      <h2 style={titleStyle}>Our Top Courses</h2>
      <p style={subtitleStyle}>Take a look at some of our popular courses</p>
      
      <div style={coursesContainerStyle}>
        {/* Course 1 */}
        <div style={courseCardStyle}>
          <img src={logo5}  alt="Software Engineering" style={courseImageStyle}/>
          <h3 style={courseTitleStyle}>Software Engineering</h3>
          <p style={courseTextStyle}>
            Software Engineering is one of the most in-demand jobs across the globe today. 
            Software Engineers are also known as programmers, developers or coders.
          </p>
          <button style={buttonStyle}>Learn More</button>
        </div>

        {/* Course 2 */}
        <div style={courseCardStyle}>
          <img src={logo6} alt="Data Science"  style={courseImageStyle}/>
          <h3 style={courseTitleStyle}>Data Science & Analysis</h3>
          <p style={courseTextStyle}>
            The eruption of data is transforming individuals and businesses. Companies 
            are now expecting their business decisions to be based on data-led insight.
          </p>
          <button style={buttonStyle}>Learn More</button>
        </div>

        {/* Course 3 */}
        <div style={courseCardStyle}>
          <img src={logo7} alt="" style={courseImageStyle}/>
          <h3 style={courseTitleStyle}>UI/UX – Product Design</h3>
          <p style={courseTextStyle}>
            More than ever before individuals and businesses are relying on digital 
            products and services. Making an intuitive digital product design is important.
          </p>
          <button style={buttonStyle}>Learn More</button>
        </div>

        {/* Course 4 */}
        <div style={courseCardStyle}>
          <img src={logo8} alt=""  style={courseImageStyle}/>
          <h3 style={courseTitleStyle}>Digital Literacy</h3>
          <p style={courseTextStyle}>
            This course is designed to prepare you for success in a modern world full 
            of computers and digital technologies.
          </p>
          <button style={buttonStyle}>Learn More</button>
        </div>
      </div>

      <button style={viewAllButtonStyle}>View all Courses</button>
    </section>
  );
}

const sectionStyle = {
  padding: '80px 20px',
  backgroundColor: '#fff',
  textAlign: 'center'
};

const titleStyle = {
  fontSize: '42px',
  marginBottom: '10px',
  color: '#333'
};

const subtitleStyle = {
  fontSize: '18px',
  color: '#666',
  marginBottom: '50px'
};

const coursesContainerStyle = {
  display: 'flex',
  justifyContent: 'center',
  gap: '30px',
  flexWrap: 'wrap',
  maxWidth: '1200px',
  margin: '0 auto 40px'
};

const courseCardStyle = {
  backgroundColor: '#f9f9f9',
  borderRadius: '10px',
  padding: '0',
  width: '280px',
  boxShadow: '0 4px 8px rgba(0, 0, 0, 0.1)',
  overflow: 'hidden',
  textAlign: 'left'
};

const courseImageStyle = {
  width: '100%',
  height: '180px',
  objectFit: 'cover'
};

const courseTitleStyle = {
  fontSize: '22px',
  color: '#003366',
  margin: '20px 20px 10px',
  fontWeight: 'bold'
};

const courseTextStyle = {
  fontSize: '15px',
  color: '#666',
  lineHeight: '1.6',
  margin: '0 20px 20px',
  minHeight: '80px'
};

const buttonStyle = {
  backgroundColor: '#003366',
  color: 'white',
  padding: '10px 25px',
  border: 'none',
  borderRadius: '5px',
  cursor: 'pointer',
  fontSize: '14px',
  margin: '0 20px 20px',
  fontWeight: 'bold'
};

const viewAllButtonStyle = {
  backgroundColor: '#ff6b6b',
  color: 'white',
  padding: '15px 40px',
  border: 'none',
  borderRadius: '5px',
  cursor: 'pointer',
  fontSize: '16px',
  fontWeight: 'bold',
  marginTop: '20px'
};

export default Courses;