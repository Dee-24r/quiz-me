import { useState } from 'react'
import QuestionCard from './components/QuestionCard';

export default function App(){
  return (
    <QuestionCard question = "Which of these countries is located the FURTHEST away from the South China Sea?"
    choices = {["Bangladesh", "Malaysia", "Vietnam", "Philippines"]}
    question_number = {1}

    />
  );
}
