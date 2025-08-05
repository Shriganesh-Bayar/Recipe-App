import React from 'react'

const Item = ({ item }) => {
    return (
        <div>
            <img src={`https://spoonacular.com/cdn/ingredents_100x100/${item.image}`} alt="" />
            <h3>{item.name}</h3>
            <h3>Consitency: {item.consistency}</h3>
            <h3>Quantity: {item.measures.metric.amout} grams</h3>
        </div>
    )
}

export default Item