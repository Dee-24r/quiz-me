const API_URL = import.meta.env.VITE_API_URL;

console.log("OSHEY FINE BABE");
console.log(API_URL);


export async function getQuestions() {
    const response = await fetch(`${API_URL}/questions`);

    if(!response.ok){
        throw new Error("Couldn't load questions");
    }

    return await response.json();
}