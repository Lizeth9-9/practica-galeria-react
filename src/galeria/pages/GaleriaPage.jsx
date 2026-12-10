import { useState } from "react";
import { Cards } from "../components/Cards";
import { Form } from "../components/Form";
import { Grid } from "../components/Grid";

export const GaleriaPage = () => {
    const [categorias, setcategorias] = useState([]);
    console.log(categorias);

    return (
        <>
            <header>
                <h1>Practica React </h1>
            </header>

            <main>
                <h2> Galeria fotos </h2>
                {/* FORMULARIO:  recibe la categoria por UseState de el padre GaleriaPage
                  recibe categoria el array del la api y envia con el evento submit*/}

                <Form categorias={categorias} setcategorias={setcategorias} />

                {/* RETICULA: llamada API - recibe array de la api de cada categoria y pinta tantas card como categoria tenga */}
                <Grid />
                {/* CARDS : recibe la foto y se mete en un article con sus atributos titulo y src */}

                <Cards />
            </main>

            <footer>
                <p>Pie de pagina</p>
            </footer>
        </>
    );
};
