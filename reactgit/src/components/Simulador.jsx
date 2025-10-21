import React, {Fragment, useRef, useState} from "react";
import "../css/style.css";
import { v4 as uuid } from 'uuid';
import {Postit} from "./Postit";

export function Simulador(){
    const [listadoPostIt, setPostIt] = useState([
        {id: 1, titulo: 'Jugar Genshin', descripcion: 'Hacer las dailys'},
        {id: 2, titulo: 'Salir', descripcion: 'Ir a comprar pan'},
        {id: 3, titulo: 'Hacer ejercicio', descripcion: 'Hacer 100 sentadillas'},
        {id: 4, titulo: 'Tomar agua', descripcion: 'Recordar tomar 2 litros de agua al día'}
    ]);

    const inputTitulo = useRef();
    const inputDescripcion = useRef();

    const agregarPostIt = () => {
        const inputTituloTexto = inputTitulo.current.value;
        const inputDescripcionTexto = inputDescripcion.current.value;

        setPostIt((prevPostIt) => {
            const nuevoPostIt = {
                id: uuid(),
                titulo: inputTituloTexto,
                descripcion: inputDescripcionTexto,
            }

            return [...prevPostIt, nuevoPostIt]
        });
    }

    const eliminarPostIt = (id) => {
        setPostIt((prevPostIt) =>
            prevPostIt.filter((postit) => postit.id !== id));
    }

    return (
        <Fragment>
            <div>
                <h1> Post It Simulator! </h1>

                <div className="d-flex gap-3" style={{marginLeft:"15px", alignItems: "left" }}>
                    <input ref={inputTitulo} className="form-control" type="text" placeholder="Título" style={{ width: "450px" }}/>
                    <input ref={inputDescripcion} className="form-control" type="text" placeholder="Descripción" style={{ width: "500px" }}/>
                    <button onClick={agregarPostIt} className="btn btn-dark" style={{ width: "300px" }}> Agregar</button>
                </div>

                    <ul>
                    {listadoPostIt.map((postit) => (
                        <Postit
                            otroprops={postit}
                            key={postit.id}
                            funcionEnviada={eliminarPostIt}
                        >
                        </Postit>
                    ))}
                </ul>
            </div>
        </Fragment>
    )
}