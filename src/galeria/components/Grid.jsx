import styles from "./Grid.module.css";
import { useState } from "react";
import { Cards } from "./Cards";
import { useEffect } from "react";
import { Paginacion } from "./Paginacion";

//VARIABLES

export const Grid = ({ categoria }) => {
    const [data, setData] = useState([]);
    const [error, setError] = useState(false);
    const [paginacion, setPaginacion] = useState(1);
    
    const envs = import.meta.env;
    // llamada api

    const llamadaApi = async () => {
        try {
            const respuesta = await fetch(
                `${envs.VITE_URL_BASE_UNSPLASH}?query=${categoria}&page=${paginacion}`,
                {
                    method: "GET",
                    headers: {
                        Authorization: `Client-ID ${envs.VITE_ACCESS_KEY}`,
                        //utilizar .env para ocultar key
                    },
                },
            );

            if (!respuesta.ok) {
                throw "Hay error";
            }
            const datos = await respuesta.json();
            setData(datos.results);
            setError(false);
        } catch (error) {
            setError(true);
            setData([]);
        }
    };

    useEffect(() => {
        llamadaApi();
    }, [categoria, paginacion]);

    return (
        <section className={styles.contenedor}>
            <h2 className={styles.categoria}>{categoria}</h2>
            <div className={styles.grid}>
                {/* para enviar al componente foto */}

                {error == true ? (
                    <p> Lo sentimos hay un error</p>
                ) : (
                    data.map((foto) => {
                        return <Cards key={foto.id} foto={foto} />;
                    })
                )}
            </div>  
            <Paginacion paginacion={paginacion} setPaginacion={setPaginacion} data={data}/>          

        </section>
    );
};

 

 