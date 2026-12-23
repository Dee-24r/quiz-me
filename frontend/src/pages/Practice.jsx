import QuestionCard from "../components/QuestionCard";
let question = "Which of these countries is located the FURTHEST away from the South China Sea?";
let choices = ["Bangladesh", "Malaysia", "Vietnam", "Philippines"];
let question_number = 1;

export default function Practice(){
    return(

        <QuestionCard question={question} choices={choices} question_number={question_number}/>

    );
}


    