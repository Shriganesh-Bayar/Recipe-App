import React, { useEffect, useState } from 'react'
import style from '../styles/FoodDetail.module.css'
import Ingrdeints from './Ingrdeints';

const FoodDetail = ({ foodId }) => {
    const [food, setFood] = useState({});
    const [isLoading, setIsLoading] = useState(0);
    const url = `https://api.spoonacular.com/recipes/${foodId}/information`;
    const API_KEY = import.meta.env.VITE_API_KEY;
    useEffect(() => {
        const fetchFood = async () => {
            try {
                const res = await fetch(`${url}?apiKey=${API_KEY}`);
                console.log(res);
                if (!res.ok) {
                    console.log("Not found")
                    return;
                }
                setIsLoading(1);
                const data = await res.json();
                console.log(data);
                setFood(data);
                setIsLoading(2);
            } catch (err) {
                console.log(err);
            }
        }
        fetchFood();
    }, [foodId]);
    return (
        <div className={style.container}>
            {isLoading == 0 ?
                "" : isLoading == 1 ?
                    <p className={style.loading}>Loading...</p> : (
                        <>
                            <h1 className={style.title}>{food.title}</h1>
                            <img className={style.image} src={food.image} alt={food.title} />
                            <div className={style.details}>
                                <span><strong>🕓 {food.readyInMinutes} minutes</strong></span>
                                <span><strong>👥 Serves {food.servings}</strong></span>
                                <span>{food.vegetarian ? "🌱 Vegetarian" : "🥩 Non-Vegetarian"}</span>
                                <span>{food.vegan ? "🌿 Vegan" : ""}</span>
                            </div>
                            <div className={style.price}>
                                💲<span>{(food.pricePerServing / 100).toFixed(2)} per serving</span>
                            </div>
                            <div className={style.instructions}>
                                <h2>Instructions</h2>
                                <ul>
                                    {food.analyzedInstructions?.[0]?.steps?.map((step, index) => (
                                        <li key={index}>{step.step}</li>
                                    )) || <li>No instructions available</li>}
                                </ul>
                            </div>
                            <div className={style.ingredients}>
                                <Ingrdeints extendedIngredients={food.extendedIngredients}/>
                            </div>
                        </>
                    )
            }
        </div>
    );
}

export default FoodDetail;