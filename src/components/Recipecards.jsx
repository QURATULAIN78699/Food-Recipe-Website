import { useState } from "react";
import { Link } from "react-router-dom";

function Recipecards({
    id,
    name,
    image,
    description,
    time,
    ingredients,
    instructions,
    onFavorite,
    isFavorite,
}) {
    const [showrecipe, setshowrecipe] = useState(false);

    const event = () => {
        setshowrecipe(!showrecipe);
    };

    return (
        <div className="recipe-items">
            <img
                src={image}
                alt={name}
                className="recipeimage"
            />

            <h2>{name}</h2>

            <p>{description}</p>

            <p>Cooking time: {time}</p>

            {showrecipe && (
                <>
                    <h3>Ingredients:</h3>

                    <ul>
                        {ingredients.map((ingredient) => (
                            <li key={ingredient}>
                                {ingredient}
                            </li>
                        ))}
                    </ul>

                    <p>
                        <strong>Instructions:</strong>{" "}
                        {instructions}
                    </p>
                </>
            )}

            <button onClick={event}>
                {showrecipe ? "Hide recipe" : "Show recipe"}
            </button>

            <button onClick={onFavorite}>
                {isFavorite
                    ? "Remove from favourite"
                    : "Add to favourite"}
            </button>

            <Link to={`/recipe/${id}`}>
                View full recipe
            </Link>
        </div>
    );
}

export default Recipecards;