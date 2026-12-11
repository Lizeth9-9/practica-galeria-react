import { useState } from "react";
import { useId } from "react";
import { Form } from "../components/Form";
import { Grid } from "../components/Grid";


export const GaleriaPage = () => {

    // const id = Date.now()
    const [categorias, setCategorias] = useState([]);

    
    console.log(categorias);

    return (
        <>
            


            <>
                <h2> Galeria fotos </h2>
                {/* FORMULARIO:  recibe la categoria por UseState de el padre GaleriaPage
                  recibe categoria el array del la api y envia con el evento submit*/}

                <Form categorias={categorias} setCategorias={setCategorias} />

                {/* RETICULA: llamada API - recibe array de la api de cada categoria y pinta tantas card como categoria tenga */}
                

                {categorias.map((categoria)=>{
                
                  return <>  <Grid key={categoria}  categoria={categoria}/></>
                })}
                
                
                {/* CARDS : recibe la foto y se mete en un article con sus atributos titulo y src */}

            </>

            
        </>
    );
};
