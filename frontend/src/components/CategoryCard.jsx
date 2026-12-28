export default function CategoryCard({name, image, selectedCateg, setSelectedCateg}){
    return(
        <button className={selectedCateg === name ? "category-card active" : "category-card"} onClick={() => setSelectedCateg(name)} >
            <span className="card">
                <span className="card-front">
                    <img src={image} alt="category image" />
                    <span>{name}</span>
                </span>

                <span className="card-back">
                    {name}
                </span>
            </span>
        </button>
    );
}