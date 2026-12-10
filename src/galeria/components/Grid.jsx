import { Cards } from "./Cards";

export const Grid = ({ categoria }) => {
    // llamada api

    const baseUrl = "https://api.unsplash.com/";

    const llamadaApi = async () => {
        try {
            const respuesta = await fetch(baseUrl, {
                method: "GET",
                headers: {
                    Authorization:
                        "Client-ID wZuQbO_mhBlU0SNwPq5PQG0B4n-89-9cOUmEbe1lZQM",
                },
            });
            // Convertimos la respuesta a JSON
            const datos = await respuesta.json();

        } catch (error) {
            console.error(error);
            
        }
    };

    return (
        <section>
            <h2>{categoria}</h2>
            <div>
                <Cards />
            </div>
        </section>
    );
};
