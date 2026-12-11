import { use, useState } from "react";
import { Cards } from "./Cards";

//VARIABLES
const url_key = ACCESS_KEY; //variable para llamar a la API
const url_base = 'https://api.unsplash.com/search/photos'

export const Grid = ({ categoria }) => {

    // llamada api

    const baseUrl = "https://api.unsplash.com/";

    const llamadaApi = async () => {
        try {
            const respuesta = await fetch(baseUrl/search/photos, {
                method: "GET",
                headers: {
                    Authorization:
                        `Client-ID ${url_key}`,
                        //utilizar .env para ocultar key
                },
            });
            // Convertimos la respuesta a JSON
            const datos = await respuesta.json();

        } catch (error) {
            console.error(error);
            res.status(404).json({
            ok: false,
            msg: "No hay imagenes con esta categoria"
        });

        }
    };


    const [categorias, setCategorias] = useState([]);
    categorias.map((categoria) => {
        return (
            <section>
                <h2>{categoria}</h2>
                <div>
                    //para enviar al componente foto
                    <Cards foto={foto}/>
                </div>
            </section>
        );
    })
};

