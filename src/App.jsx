import "./App.css";
import { Paginacion } from "./galeria/components/Paginacion";
import { GaleriaPage } from "./galeria/pages/GaleriaPage";

function App() {

    return (
        <>
            <header>
                <h1>Practica React </h1>
            </header>

            <main>
                <GaleriaPage />

            </main>



            <footer>
                <p>Copyright © 2026 Team Two.</p>
            </footer>


        </>
    );
}

export default App;
