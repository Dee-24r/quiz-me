import { useState } from 'react';
import Navbar from './components/Navbar';
import Footer from './components/Footer';
import Home from './pages/Home';
import Practice from './pages/Practice';
import Result from './components/Result';

export default function App(){
  const [activePage, setActivePage] = useState("Home")

  return (
    <>
      <Navbar setActivePage={setActivePage}/>

      {activePage === "Home" && <Home setActivePage={setActivePage}/>}

      {activePage === "Practice" && <Practice setActivePage={setActivePage} /> }

      <Footer/>

    </>
  );
}