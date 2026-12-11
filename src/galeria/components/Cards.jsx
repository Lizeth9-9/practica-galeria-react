const categoria = [
  { title: 'objeto 1', descripción: 'descripción objeto 1'},
  { title: 'objeto 2', descripción: 'descripción objeto 2'},
  { title: 'objeto 3', descripción: 'descripción objeto 3'},
];
export const Cards = ({ foto }) => {

    return (
        <article className="Card">
            <h3>Titulo</h3>
            <div>Foto</div>
            <p>Src</p>
        </article>
    );
};
