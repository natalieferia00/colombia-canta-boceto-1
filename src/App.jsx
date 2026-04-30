import Navbar from './components/Navbar';
import Hero from './components/Hero';
import Carousel from './components/Carousel';
import Experience from './components/Experience';
import EventsPanel from './components/EventsPanel';
import Footer from './components/Footer'; // Importa el componente

function App() {
  return (
    <div className="App">
      <Navbar />
      <main>
        <Hero />
        <Carousel />
        <Experience />
      </main> 
      <EventsPanel />
       <Footer />
    </div>
  );
}

export default App;