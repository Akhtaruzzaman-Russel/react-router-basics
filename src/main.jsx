import { StrictMode } from 'react'
import { createRoot } from 'react-dom/client'
import './index.css'
import App from './App.jsx'

import { BrowserRouter, Route, Routes } from "react-router";
import About from './pages/About.jsx';
import Service from './pages/Service.jsx';
import Contact from './pages/Contact.jsx';

createRoot(document.getElementById('root')).render(
      <BrowserRouter>
          <Routes>
            <Route path="/" element={<App />} />
            <Route path= "/about" element = { <About /> } />
            <Route path= "/service" element = { <Service /> } />
            <Route path= "/contact" element = { <Contact /> } />
          </Routes>
      </BrowserRouter>,
)
