export const Form = ({ categorias, setcategorias }) => {
    const handleSubmit = (ev) => {
        ev.preventDefault();

        const valorInput = ev.target.categoria.value;
        // console.log(valorInput);
        setcategorias([valorInput, ...categorias]);
    };

    return (
        <form action="" onSubmit={handleSubmit}>
            <input type="text" name="categoria" placeholder="Buscar" />
            <button type="submit">Buscar</button>
        </form>
    );
};
