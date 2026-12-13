import styles from "./Paginacion.module.css";


export const Paginacion = ({ paginacion, setPaginacion, data }) => {
    console.log("data es:", data)
    const handleBeforeClick = () => {
        paginacion > 1 && setPaginacion(paginacion - 1);
    }
    const handleNextClick = () => {
        data?.length > 0 && setPaginacion(paginacion + 1);
    };

    return (
        <div >
            <ul className={styles.listaPaginacion}>
                {paginacion > 1 && <li><button className={styles.botonPaginacion} type="button" onClick={handleBeforeClick}>Anterior</button></li>}
                {paginacion > 1 && <li> {(paginacion - 1)} </li>}

                <li className={styles.numPaginacion}> {paginacion} </li> 

                {data?.length === 10 && <li> {(paginacion + 1)} </li>}
                {data?.length === 10 && <li><button className={styles.botonPaginacion} type="button" onClick={handleNextClick}>Sigiente</button></li>}
            </ul>
        </div>
    )
}