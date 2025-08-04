import React from 'react'
import FoodItem from './FoodItem'

const FoodList = ({ foodItems, setFoodItems, setFoodId }) => {
    return (
        <div>
            {foodItems.map((food) => (
                <FoodItem key={food.id} food={food} setFoodId={setFoodId} />
            ))}
        </div>
    )
}

export default FoodList