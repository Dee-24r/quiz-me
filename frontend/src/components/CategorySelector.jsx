import { useState } from "react";
import CategoryCard from "./CategoryCard";

import entertainmentImg from '../assets/images/entertainmentImg.jfif'
import scienceTechImg from '../assets/images/scienceTechImg2.jfif'
import worldSocietyImg from '../assets/images/worldSocietyImg.jfif'
import sportLifestyleImg from '../assets/images/sportsLifestyleImg.jfif'
import generalCultureImg from '../assets/images/generalCulture2.jfif'
import randomImg from '../assets/images/randomImg2.jfif'

const categoricalGroups = [
    {name: "Entertainment", image: entertainmentImg, subcategories: ["Books", "Film", "Music", "Musicals & Theatre",
        "Television", "Video Games", "Board Games", "Comics", "Anime & Manga", "Cartoons & Animations"]},
    {name: "Science & Technology", image: scienceTechImg, subcategories: ["Science & Nature", "Computers", "Mathematics", "Gadgets", "Animals"] },
    {name: "World & Society", image: worldSocietyImg, subcategories: ["Geography", "History", "Politics", "Mythology"]},
    {name: "Sports & Lifestyle", image: sportLifestyleImg, subcategories: ["Sports", "Vehicles", "Celebrities"]},
    {name: "General & Culture", image: generalCultureImg, subcategories: ["General Knowledge", "Art"]},
    {name: "Mix", image: randomImg, subcategories: []}
];

export default function CategorySelector(){
    const [selectedCateg, setSelectedCateg] = useState(null);
    const [selectedSubCateg, setSelectedSubCateg] = useState(null);

    const currentGroup = categoricalGroups.find((group) => group.name === selectedCateg);
    return(
        <section>
            <h2 className="config-prompt">Select a Category</h2>
            <div className="category-selector">
                {categoricalGroups.map( (group) => <CategoryCard name={group.name} image={group.image} selectedCateg={selectedCateg} setSelectedCateg={setSelectedCateg} /> )}
            </div>
            <section className="subcategories-display">
                {currentGroup && currentGroup.subcategories.map( (subcateg) => (<button className={selectedSubCateg===subcateg? "reg-buttons selected" : "reg-buttons"} onClick={() => setSelectedSubCateg(subcateg)}>{subcateg}</button> )) }
            </section>
        </section>
    );

}