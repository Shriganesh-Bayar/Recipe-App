import React from 'react'
import style from '../styles/InnerContainer.module.css'

const InnerContainer = ({ children }) => {
    return (
        <div className={style.container} >
            {children}
        </div>
    )
}

export default InnerContainer