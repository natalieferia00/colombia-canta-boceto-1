import React from 'react';
import Navbar from './components/Navbar';
import Hero from './components/Hero';
// AÑADE ESTA LÍNEA:
import About from './components/About'; 

import Carousel from './components/Carousel';
import Experience from './components/Experience';
import Footer from './components/Footer';

function App() {
  return (
    <div className="App">
      <Navbar />
      <main>
        <Hero />
        {/* Ahora que está importado, ya no dará error */}
        <About /> 
        <Carousel />
        <Experience />
      </main>
      <Footer />
    </div>
  );
}

export default App;