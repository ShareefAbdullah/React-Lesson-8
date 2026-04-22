import React from "react";
import bracketIcon from "../Checkout/shopping-cart-solid.svg"

export const Checkout = ({database}) => {
    return (
        <div className="checkout">
            <img src={bracketIcon} alt="" />
            <span className="counter">
                {
                    database.filter(el => el.bought === true).length
                }
            </span>
        </div>
    )
}