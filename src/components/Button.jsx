import React from "react";

export const Button = ({product, setBought}) => {
    return (
        <div className="card-button">
            <button
                className="btn" 
                onClick={() => setBought(product.id)} 
                disabled = {product.bought}
            >
                    {product.bought ? "Добавлено в корзину" : "Добавить в корзину"}
            </button>
        </div>
    )
}