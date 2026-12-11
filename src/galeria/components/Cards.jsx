import styles from "./Cards.module.css";

export const Cards = ({ foto }) => {
    return (
        <article className={styles.Cards}>
            <div className={styles.imagen}>
                <img src={foto.urls.small} alt={foto.alt_description} />
            </div>

            {foto.user.name && (
                <h3 className={styles.autor}>Autor: {foto.user.name}</h3>
            )}

            {foto.description && (
                <p className={styles.descripcion}>
                    Descripción: {foto.description}
                </p>
            )}
        </article>

        

    );
};
