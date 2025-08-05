import React from 'react'
import Item from './Item'

const Ingrdeints = ({ extendedIngredients }) => {
    return (
        <div>
            {
                extendedIngredients.map((item) => (
                    <Item key={item.id} item={item} />
                ))
            }
        </div>
    )
}

export default Ingrdeints