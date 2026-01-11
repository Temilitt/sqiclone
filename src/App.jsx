import React from 'react';
import './App.css';
import Header from './components/Header';
import Hero from './components/Hero';
import Program from './components/Program';
import Courses from './components/Courses';
import Companies from './components/Companies';
import Footer from './components/Footer';

function App() {
  return (
    <div className="App">
      <Header />
      <Hero />
      <Program/>
      <Courses/>
      <Companies/>
      <Footer/>
    </div>
  );
}

export default App;
