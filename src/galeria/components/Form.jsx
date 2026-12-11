import styles from "./Form.module.css";

export const Form = ({ categorias, setCategorias }) => {
    const handleSubmit = (ev) => {
        ev.preventDefault();
        const valorInput = ev.target.categoria.value.trim().toUpperCase();
        setCategorias([valorInput, ...categorias]);
        ev.target.reset();
    };

    return (
        <form action="" onSubmit={handleSubmit} className={styles.formulario}>
            <input
                type="text"
                name="categoria"
                placeholder="Buscar"
                className={styles.inputCategoria}
            />
            <button className={styles.botonSubmit} type="submit">
                Buscar
            </button>
        </form>
    );
};
