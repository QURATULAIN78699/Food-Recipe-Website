import { useState } from "react";
import { Routes, Route } from "react-router-dom";
import Home from "./pages/Home";
import Favorites from "./pages/Favorites";
import RecipeDetails from "./pages/RecipeDetails";
function App() {
    const [favorites, setFavorites] = useState([]);

    const handleFavorite = (recipe) => {
        const alreadyFavorite = favorites.some(
            (favorite) => favorite.id === recipe.id
        );

        if (alreadyFavorite) {
            setFavorites(
                favorites.filter(
                    (favorite) => favorite.id !== recipe.id
                )
            );
        } else {
            setFavorites([...favorites, recipe]);
        }
    };

    return (
    <Routes>
        <Route
            path="/"
            element={
                <Home
                    favorites={favorites}
                    onFavorite={handleFavorite}
                />
            }
        />
         <Route
    path="/recipe/:id"
    element={<RecipeDetails />}
/>
        <Route
            path="/favorites"
            element={
                <Favorites
                    favorites={favorites}
                    onFavorite={handleFavorite}
                />
            }
        />
    </Routes>
);
}
export default App;