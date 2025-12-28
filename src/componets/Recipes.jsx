
// import { Navigate } from "./Navigate.jsx";
import Navigate from './Navigate';
import "./Recipes.css";
import { useState,useEffect } from "react";
function Recipes() {
  const [recipes, setRecipes] = useState([]);

  useEffect(() => {
    const fetchdata = async () => {
      const response = await fetch("https://dummyjson.com/recipes");
      const data = await response.json();
      console.log(data);
      setRecipes(data.recipes);
    };
    fetchdata()

  }, []);

  return (
    <>
    <Navigate/>
        <div className="recipes-grid">
      
      {recipes.map((recipe) => (

        <div className="recipe-card" key={recipe.id}>
          <div className="title" >
            <h1 >Recipes</h1>
          </div>
          <h3>{recipe.name}</h3>
          <p>{recipe.cuisine}</p>
          <img src={recipe.image} alt={recipe.name} width="200" />
        </div>
      ))}
    </div>
    </>




  );
}
export default Recipes;