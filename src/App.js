import { Routes, Route } from "react-router";
import Home from "./Pages/Home";
import FAQ from "./Pages/FAQ";
import Footer from "./Components/Footer";
import NavBar from "./Components/NavBar";
import Contact from "./Components/Contact";
import './App.css'
import NotFound from "./Pages/NotFound";
import Portfolio from "./Components/Portfolio";
import Pricing from "./Pages/Pricing";
import About from "./Pages/About";

function App() {

  return (

    <div className="bg-primary-dark">
      <NavBar />
      <Routes>
        <Route path="/" element={<Home />} />
        <Route path="/portfolio" element={<Portfolio />} />
        <Route path="/contact" element={<Contact />} />
        <Route path="/pricing" element={<Pricing />} />
        <Route path="/faq" element={<FAQ />} />
        <Route path="/about" element={<About />} />
        <Route path="*" element={<NotFound />} />
      </Routes>
      <Footer />
    </div>


  )

}

export default App;
