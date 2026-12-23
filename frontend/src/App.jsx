import { useState } from 'react'
import QuestionCard from './components/QuestionCard';
import Navbar from './components/Navbar';
import Footer from './components/Footer';
import Home from './components/Home';

export default function App(){
  return (
    <>
      <Navbar/>

      <Home/>

    {/* 
      <QuestionCard question = "Which of these countries is located the FURTHEST away from the South China Sea?"
      choices = {["Bangladesh", "Malaysia", "Vietnam", "Philippines"]}
      question_number = {1}
      /> */}

    
    <Footer/>

    </>
  );
}