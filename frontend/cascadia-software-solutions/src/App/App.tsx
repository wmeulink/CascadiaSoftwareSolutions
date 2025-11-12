import Header from '../Header/Header';
import HomePage from '../Pages/HomePage/HomePage'
import ContactPage from '../Pages/ContactPage/ContactPage';
import Footer from '../Footer/Footer';
import { BrowserRouter, Routes, Route } from 'react-router-dom';
import './App.css';
import OurApproachPage from '../Pages/OurApproachPage/OurApproachPage';

const App = () => {
  return (
    <div className="app">
      <BrowserRouter>
        <Header />
            <Routes>
              <Route path="/" element={<HomePage />} />
              <Route path="/contact" element={<ContactPage />} />
              <Route path='our-apprach' element={<OurApproachPage />} />
            </Routes>
        <Footer />
        </BrowserRouter>
    </div>
  );
};

export default App;
