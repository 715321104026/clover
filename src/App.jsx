// App.jsx
import React from "react";
import { Routes, Route,  BrowserRouter } from "react-router-dom";

import Navbar from "./components/Navbar";
import HeroPages from "./Pages/HeroPages";
import Footer from "./components/Footer";

import ProductPages from "./Pages/ProductPages";
import ReviewPage from "./Pages/ReviewPage";
import BenifitPages from "./Pages/BenifitPages";
import PricingPages from "./Pages/PricingPages";
import Changelog from "./Pages/Changelog";




export default function App() {      
  return (
  <BrowserRouter>
      <Navbar />

      <Routes>
        <Route path="/" element={<HeroPages />} />
         <Route path="/product" element={<ProductPages/>} />
         <Route path="/reviews" element={<ReviewPage/>}/>
         <Route path="/benefits" element={<BenifitPages/>}/>
         <Route path="/pricing" element={<PricingPages/>}/>
         <Route path="/changelog" element={<Changelog/>}/>
      </Routes>
      <Footer/>
      </BrowserRouter>
    
  );
}
