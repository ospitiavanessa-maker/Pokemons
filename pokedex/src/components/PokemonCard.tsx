import { Link } from "react-router-dom";
import { useState, useEffect } from "react";

interface pokInter {
    id: number,
    name: string,
    image: string,
    type: string
}

function PokemonCard({ id, name, image, type }: pokInter) {

    const [esFavorito, setEsFavorito] = useState(false);

    useEffect(() => {
        const favoritos = JSON.parse(localStorage.getItem("favoritos") || "[]");
        setEsFavorito(favoritos.includes(id));
    }, [id]);

    const toggleFavorito = (e: React.MouseEvent) => {
        e.preventDefault(); // evita que el clic navegue al detalle

        const favoritos = JSON.parse(localStorage.getItem("favoritos") || "[]");

        let nuevosFavoritos;
        if (favoritos.includes(id)) {
            nuevosFavoritos = favoritos.filter((favId: number) => favId !== id);
        } else {
            nuevosFavoritos = [...favoritos, id];
        }

        localStorage.setItem("favoritos", JSON.stringify(nuevosFavoritos));
        setEsFavorito(!esFavorito);
    }

    return (

        <Link to={`/pokemon/${id}`} className="text-decoration-none text-dark">

            <div className="card m-2">

                <button
                    onClick={toggleFavorito}
                    style={{ border: "none", background: "none", fontSize: "1.5rem" }}
                >
                    {esFavorito ? "❤️" : "🤍"}
                </button>

                <img
                    src={image}
                    className="card-img-top"
                />

                <div className="card-body">

                    <h3>{name}</h3>

                    <p>
                        Tipo: {type}
                    </p>

                </div>

            </div>

        </Link>

    )

}

export default PokemonCard;