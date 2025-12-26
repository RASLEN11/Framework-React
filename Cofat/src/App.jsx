import React from 'react';
import { BrowserRouter as Router, Routes, Route } from 'react-router-dom';
import { ThemeProvider } from './contexts/ThemeContext';
import { LanguageProvider } from './contexts/LanguageContext';
import Header from './components/Header/Header';
import Footer from './components/Footer/Footer';
import ToggleButtons from './components/ToggleButtons/ToggleButtons';
import Home from './pages/Home/Home';
import About from './pages/About/About';
import Contact from './pages/Contact/Contact';
import Stats from './pages/Stats/Stats';
import Careers from './pages/Careers/Careers';
import Products from './pages/Products/Products';
import Locations from './pages/Locations/Locations';
import ErrorPage from './pages/Error/Error';
import 'bootstrap/dist/css/bootstrap.min.css';
import './styles/App.css';

function App() {
  // NOTE: ThemeProvider now handles theme application
  // Remove useEffect since ThemeContext handles it

  return (
    <Router>
      <ThemeProvider>
        <LanguageProvider>
          <div className="App">
            <Header />
            <ToggleButtons />
            <main className="main-content">
              <div className="container">
                <Routes>
                  <Route path="/" element={<Home />} />
                  <Route path="/about" element={<About />} />
                  <Route path="/contact" element={<Contact />} />
                  <Route path="/stats" element={<Stats />} />
                  <Route path="/careers" element={<Careers />} />
                  <Route path="/products" element={<Products />} />
                  <Route path="/locations" element={<Locations />} />
                  <Route path="*" element={<ErrorPage />} />
                </Routes>
              </div>
            </main>
            <Footer />
          </div>
        </LanguageProvider>
      </ThemeProvider>
    </Router>
  );
}

export default App;