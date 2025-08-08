
import './App.css';
import { BrowserRouter, Routes, Route } from 'react-router-dom';
import Header from "./components/Header";
import Footer from './components/Footer';
import Home from "./pages/Home";
import About from "./pages/About";
import Foundation from "./pages/Foundation";
import Miracleengineering from "./pages/Miracleengineering";
import Contact from "./pages/Contact";

function App() {
  return (
    <>
    <BrowserRouter>
     <Header />
        <Routes>
          <Route path='/' element={<Home />} />
          <Route path='/home' element={<Home />} />
          <Route path='/about' element={<About />} />
          <Route path='/foundation' element={<Foundation />} />
          <Route path='/miracleengineering' element={<Miracleengineering />} />
          <Route path='/contact' element={<Contact />} />
        </Routes>
      <Footer/>
    </BrowserRouter>
    </>
  );
}

export default App;
