import { act, useState } from 'react';
import Navbar from './components/Navbar';
import Footer from './components/Footer';
import Home from './pages/Home';
import Practice from './pages/Practice';
import Jeopardy from './pages/Jeopardy';
import Timed from './pages/Timed';
import Endless from './pages/Endless';
import QuizConfig from './components/QuizConfig';

export default function App(){
  const [activePage, setActivePage] = useState("Home")
  
  return (
    <>
      <Navbar setActivePage={setActivePage}/>
      
      {activePage === "Home" && <Home setActivePage={setActivePage}/>}

      {activePage === "Practice" && <Practice/> }

      {activePage === "Jeopardy" && <Jeopardy/> }

      {activePage === "Timed" && <Timed/> }

      {activePage === "Endless" && <Endless/>}

      <Footer/>

    </>
  );
}