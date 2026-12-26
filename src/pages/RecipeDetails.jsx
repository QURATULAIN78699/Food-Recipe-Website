import { useEffect, useState } from "react";
import { useParams, Link } from "react-router-dom";
import "../App.css";

function RecipeDetails() {
    const { id } = useParams();

    const [recipe, setRecipe] = useState(null);
    const [loading, setLoading] = useState(true);
    const [error, setError] = useState("");

    useEffect(() => {
        fetch(`https://dummyjson.com/recipes/${id}`)
            .then((response) => {
                if (!response.ok) {
                    throw new Error("Recipe not found");
                }

                return response.json();
            })
            .then((data) => {
                setRecipe(data);
                setLoading(false);
            })
            .catch((error) => {
                console.log(error);
                setError("Recipe load nahi ho saki.");
                setLoading(false);
            });
    }, [id]);

    if (loading) {
        return <p>Loading recipe...</p>;
    }

    if (error) {
        return <p>{error}</p>;
    }

    return (
        <div className="recipe-details">
            <Link to="/">Back to Home</Link>

            <h1>{recipe.name}</h1>

            <img
                src={recipe.image}
                alt={recipe.name}
                className="recipeimage"
            />

            <p>Cuisine: {recipe.cuisine}</p>

            <p>
                Cooking time:{" "}
                {recipe.prepTimeMinutes +
                    recipe.cookTimeMinutes}{" "}
                minutes
            </p>

            <h2>Ingredients</h2>

            <ul>
                {recipe.ingredients.map((ingredient) => (
                    <li key={ingredient}>{ingredient}</li>
                ))}
            </ul>

            <h2>Instructions</h2>

            <ol>
                {recipe.instructions.map((instruction, index) => (
                    <li key={index}>{instruction}</li>
                ))}
            </ol>
        </div>
    );
}

export default RecipeDetails;