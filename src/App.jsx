import "./App.css";
import { GaleriaPage } from "./galeria/pages/GaleriaPage";

function App() {
    return (
        <>
         // if URL pagina inicio, mostrar:
            {/*<Inicio/> */}
        // if URL pagina galeria, mostrar:
            <GaleriaPage />
        // if URL pagina contacto, mostrar:
            {/*<Contacto/> */}
        // if URL pagina galeria, mostrar:
        </>
    );
}

export default App;
