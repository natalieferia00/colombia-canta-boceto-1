import React from 'react';
import Navbar from './components/Navbar';
import Hero from './components/Hero';
import About from './components/About';
import Formacion from './components/Formacion'; 
import ExperienceHome from './components/Experience'; 
import ExperienciaSeccion from './components/ExperienciaSeccion'; 
import Tienda from './components/Tienda'; // Nuevo componente importado
import Carousel from './components/Carousel';
import Footer from './components/Footer';

function App() {
  const handleHomeScroll = () => {
    window.scrollTo({ top: 0, behavior: 'smooth' });
  };

  return (
    <div className="App">
      <Navbar onHomeClick={handleHomeScroll} />
      
      <main>
        <section id="inicio">
          <Hero />
        </section>

        <ExperienceHome />

        <section id="nosotros">
          <About />
        </section>

        <section id="formacion">
          <Formacion />
        </section>

        <section id="experiencia">
          <ExperienciaSeccion />
        </section>

        <section id="festivales">
          <Carousel />
        </section>

        {/* 3. Nueva Sección de Tienda alineada al diseño minimalista */}
        <section id="tienda">
          <Tienda />
        </section>
      </main>

      <Footer />

      <style jsx global>{`
        html {
          scroll-behavior: smooth;
        }
        section {
          scroll-margin-top: 90px;
        }
        body {
          margin: 0;
          font-family: 'Inter', sans-serif;
          -webkit-font-smoothing: antialiased;
          background-color: #ffffff;
        }
      `}</style>
    </div>
  );
}

export default App;