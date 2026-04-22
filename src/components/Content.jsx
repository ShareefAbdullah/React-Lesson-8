import React from "react";
import { Card } from "./Card";

export const Content = ({database, setBought}) => {
    return (
        <div className="content">
            {
                database.map((el) => {
                    return (
                    <Card
                        product = {el}
                        setBought = {setBought}
                    />
                    )
                })
            }
        </div>
    )
}