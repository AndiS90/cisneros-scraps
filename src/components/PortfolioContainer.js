import React, { useState } from 'react'


import Header from './Header';
import Home from './pages/Home';
//import About from './pages/About';
//import Projects from './pages/Projects';
//import Contact from './pages/Contact';
import OurStory from './pages/OurStory';
import FAQS from './pages/FAQS';
import Travel from './pages/Travel';
import WeddingParty from './pages/WeddingParty';
import Registries  from './pages/Registries';
import RSVP from './pages/RSVP';
import Footer from "./Footer";
import 'bootstrap/dist/css/bootstrap.min.css';
import 'bootstrap-icons/font/bootstrap-icons.css';
import './pages/assets/css/Portfolio-CSS.css'
import './pages/assets/css/Reset.CSS'



export default function PortfolioContainer() {
  const [currentPage, setCurrentPage] = useState('Home');
  

  // This method is checking to see what the value of `currentPage` is. Depending on the value of currentPage, we return the corresponding component to render.
  const renderPage = () => {
    if (currentPage === 'Home') {
      return <Home />;
    }
    if (currentPage === 'OurStory') {
      return <OurStory />;
    }
    if (currentPage === 'Travel') {
      return <Travel />;
    }
    if(currentPage === 'WeddingParty'){
      return <WeddingParty />;
    } 
    if (currentPage === 'Registries') {
      return <Registries />;
    }
    if (currentPage === 'RSVP') {
      return <RSVP />;
    }
    if(currentPage === 'FAQS'){
      return <FAQS />;  
  }};

  const handlePageChange = (page) => setCurrentPage(page);

  return (
   <div>


      {/* We are passing the currentPage from state and the function to update it */}
      <Header currentPage={currentPage} handlePageChange={handlePageChange} />
      {/* Here we are calling the renderPage method which will return a component  */}
      {renderPage()}
      <Footer/>
    </div>
   
  );
};
