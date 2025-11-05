import React from 'react';
import './pages/assets/css/header.css';


// Here we are using object destructuring assignment to pluck off our variables from the props object
// We assign them to their own variable names
function Header({ currentPage, handlePageChange }) {
  return (
    <header>
      <div className="logocontainer">
      <div className="logo"></div>
    
    </div>
    <nav>
    <ul className=" ">
      {/* <li className="" >
          
          <a href="#home" onClick={() => handlePageChange('Home')}         
          className={currentPage === 'Home' ? 'nav-link active' : 'nav-link'}
          // This is a conditional (ternary) operator that checks to see if the current page is "Home"
          // If it is, we set the current page to 'nav-link-active', otherwise we set it to 'nav-link' 
          >
          Home
          </a>
      </li> */}
      <li className="">
        <a href="#home" onClick={() => handlePageChange('Home')}
          // Check to see if the currentPage is `About`, and if so we use the active link class from bootstrap. Otherwise, we set it to a normal nav-link
          className={currentPage === 'Home' ? 'nav-link active' : 'nav-link'}
          >
          Home
        </a>
      </li>
      <li className="" >
        <a href="#ourStory" onClick={() => handlePageChange('OurStory')}
          // Check to see if the currentPage is `Blog`, and if so we use the active link class from bootstrap. Otherwise, we set it to a normal nav-link
          className={currentPage === 'OurStory' ? 'nav-link active' : 'nav-link'}
          >
          Our Story
        </a>
      </li>
      <li className="" >
        <a href="#travel" onClick={() => handlePageChange('Travel')}
          // Check to see if the currentPage is `Contact`, and if so we use the active link class from bootstrap. Otherwise, we set it to a normal nav-link
          className={currentPage === 'Travel' ? 'nav-link active' : 'nav-link'}
          >
          Travel
        </a>
      </li>
      <li className="" >
        <a href="#weddingParty" onClick={() => handlePageChange('WeddingParty')}
          // Check to see if the currentPage is `Blog`, and if so we use the active link class from bootstrap. Otherwise, we set it to a normal nav-link
          className={currentPage === 'WeddingParty' ? 'nav-link active' : 'nav-link'}
          >
          Wedding Party
        </a>
      </li>
      <li className="" >
        <a href="#registries" onClick={() => handlePageChange('Registries')}
          // Check to see if the currentPage is `Contact`, and if so we use the active link class from bootstrap. Otherwise, we set it to a normal nav-link
          className={currentPage === 'Registries' ? 'nav-link active' : 'nav-link'}
          >
          Registries
        </a>
      </li>
      <li className="" >
        <a href="#rsvp" onClick={() => handlePageChange('RSVP')}
          // Check to see if the currentPage is `Contact`, and if so we use the active link class from bootstrap. Otherwise, we set it to a normal nav-link
          className={currentPage === 'RSVP' ? 'nav-link active' : 'nav-link'}
          >
          RSVP
        </a>
      </li>
      <li className="">
        <a href="#faqs" onClick={() => handlePageChange('FAQS')}
          // Check to see if the currentPage is `About`, and if so we use the active link class from bootstrap. Otherwise, we set it to a normal nav-link
          className={currentPage === 'FAQS' ? 'nav-link active' : 'nav-link'}
          >
          FAQS
        </a>
      </li>
    </ul>
    </nav>


    </header>
  );
}

export default Header;
