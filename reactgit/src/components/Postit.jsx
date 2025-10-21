import React from "react";
import "../css/style.css"
import "../css/bootstrap.min.css"

export function Postit({otroprops, funcionEnviada}){
    return (

            <li className="col-xs-12 post-it">
                <div>
                    <h2>{otroprops.titulo}</h2>
                    <p>{otroprops.descripcion}</p>
                    <button
                        onClick={() => funcionEnviada(otroprops.id)}
                        className="close"
                    >
                         ×
                    </button>
                </div>
            </li>

    )
}