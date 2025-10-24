import React from 'react';
import Navbar from './component/Navbar';  
import Home from './pages/Home';          
import Profile from './pages/Profile';     
import About from './pages/About';        
import Projects from './pages/Projects';   
import Contact from './pages/Contact';     
import Footer from './component/Footer'; 
import './App.css'; 

function App() {
  return (
    <div className="App">
      <Navbar />
      <Home />
      <Profile />
      <About />
      <Projects />
      <Contact />
      <Footer />
    </div>
  );
}

export default App;