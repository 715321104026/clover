// App.jsx
import React from "react";
import { Routes, Route,  BrowserRouter } from "react-router-dom";

import Navbar from "./components/Navbar";
import HeroPages from "./Pages/HeroPages";
import Footer from "./components/Footer";


export default function App() {
  return (
  <BrowserRouter>
      <Navbar />

      <Routes>
        <Route path="/" element={<HeroPages />} />
        {/* <Route path="/product" element={<Product />} />
        <Route path="/reviews" element={<Reviews />} />
        <Route path="/benefits" element={<Benefits />} />
        <Route path="/pricing" element={<Pricing />} />
        <Route path="/changelog" element={<Changelog />} /> */}
      </Routes>
      <Footer/>
      </BrowserRouter>
    
  );
}
