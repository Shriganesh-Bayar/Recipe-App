import React from 'react'
import style from '../styles/FoodItem.module.css'

const FoodItem = ({ food, setFoodId }) => {
    return (
        <div className={style.container}>
            <img className={style.image} src={food.image} alt="" />
            <div className={style.content} >
                <p className={style.name} > {food.title} </p>
            </div>
            <div className={style.btnContainer} >
                <button onClick={() => setFoodId(food.id)} className={style.btn} >View Recipe</button>
            </div>
        </div>
    )
}

export default FoodItem;