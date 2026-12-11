
export const Cards = ({ foto }) => {

    return (
        <article className="Card">

            <div className="imagen">

                <img src={foto.urls.small} alt={foto.alt_description} />
            </div>

            {

                foto.user.name && <h3>Autor: {foto.user.name}</h3>
            }



            {
                foto.description && <p>Descripcion:{foto.description}</p>

            }

        </article>
    );
};
