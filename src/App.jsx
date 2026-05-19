import Navbar from "./components/Navbar";
import Hero from "./components/Hero";
import Legacy from "./components/Legacy";
import Roster from "./components/Roster";
import Champions from "./components/Champions";
import Stats from "./components/Stats";
import Footer from "./components/Footer";

function App() {
  return (
    <div className="relative bg-t1dark min-h-screen noise">
      <div className="scanline" />
      <Navbar />
      <Hero />
      <Legacy />
      <Roster />
      <Champions />
      <Stats />
      <Footer />
    </div>
  );
}

export default App;
