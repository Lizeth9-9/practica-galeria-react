export const Form = ({ categorias, setCategorias }) => {
    const handleSubmit = (ev) => {
        ev.preventDefault();

        const valorInput = ev.target.categoria.value;
        // console.log(valorInput);
        setCategorias([valorInput, ...categorias]);
        ev.target.reset();
    };

    return (
        <form action="" onSubmit={handleSubmit}>
            <input type="text" name="categoria" placeholder="Buscar" />
            <button className="botonSubmit" type="submit">Buscar</button>
        </form>
    );
};
