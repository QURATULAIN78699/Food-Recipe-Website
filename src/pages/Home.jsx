import { useEffect, useState } from "react";
import "../App.css";
import Navbar from "../components/Navbar";
import Recipecards from "../components/Recipecards";
import localRecipes from "../data/recipes";

function Home({ favorites, onFavorite }) {
    const [search, setsearch] = useState("");
    const [selectedCategory, setSelectedCategory] =
        useState("All");

    const [apiRecipes, setApiRecipes] = useState([]);
    const [loading, setLoading] = useState(true);
    const [error, setError] = useState("");

    useEffect(() => {
        fetch("https://dummyjson.com/recipes")
            .then((response) => {
                if (!response.ok) {
                    throw new Error("Failed to fetch recipes");
                }

                return response.json();
            })
            .then((data) => {
                const formattedRecipes = data.recipes.map(
                    (recipe) => ({
                        id: recipe.id,
                        name: recipe.name,
                        description: recipe.cuisine,
                        time: `${
                            recipe.prepTimeMinutes +
                            recipe.cookTimeMinutes
                        } minutes`,
                        image: recipe.image,
                        ingredients: recipe.ingredients,
                        instructions:
                            recipe.instructions.join(" "),
                        category: recipe.cuisine,
                    })
                );

                setApiRecipes(formattedRecipes);
                setLoading(false);
            })
            .catch((apiError) => {
                console.log("API error:", apiError);

                setApiRecipes(localRecipes);
                setError("");
                setLoading(false);
            });
    }, []);

    const filteredrecipe = apiRecipes.filter((recipe) => {
        const matchesSearch = recipe.name
            .toLowerCase()
            .includes(search.toLowerCase());

        const matchesCategory =
            selectedCategory === "All" ||
            recipe.category === selectedCategory;

        return matchesSearch && matchesCategory;
    });

    return (
        <>
            <Navbar />

            <div className="box">
                <h1>Food Recipes</h1>
                <p>Delicious recipes</p>
                <button>Explore Recipes</button>
            </div>

            <input
                type="text"
                placeholder="Search recipes..."
                value={search}
                onChange={(event) =>
                    setsearch(event.target.value)
                }
            />

            <select
                value={selectedCategory}
                onChange={(event) =>
                    setSelectedCategory(event.target.value)
                }
            >
                <option value="All">All</option>
                <option value="Italian">Italian</option>
                <option value="Asian">Asian</option>
                <option value="American">American</option>
                <option value="Mexican">Mexican</option>
                <option value="Indian">Indian</option>
                <option value="Pakistani">Pakistani</option>
                <option value="Fast Food">Fast Food</option>
            </select>

            {loading && <p>Loading recipes...</p>}

            {error && <p>{error}</p>}

            {!loading && !error && (
                <div className="recipe-card">
                    {filteredrecipe.length === 0 && (
                        <p>No recipes found.</p>
                    )}

                    {filteredrecipe.map((recipe) => (
                        <Recipecards
                            key={recipe.id}
                            id={recipe.id}
                            name={recipe.name}
                            description={recipe.description}
                            image={recipe.image}
                            time={recipe.time}
                            ingredients={recipe.ingredients}
                            instructions={recipe.instructions}
                            isFavorite={favorites.some(
                                (favorite) =>
                                    favorite.id === recipe.id
                            )}
                            onFavorite={() =>
                                onFavorite(recipe)
                            }
                        />
                    ))}
                </div>
            )}

            <p>Total favorites: {favorites.length}</p>
        </>
    );
}

export default Home;