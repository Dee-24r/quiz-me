import Quiz from "../components/Quiz";
import QuizConfig from "../components/QuizConfig";

export default function Practice(){
    return(
        <>
            <QuizConfig game_mode={"Practice"}/>
            <Quiz/>
        </>
    );
}
