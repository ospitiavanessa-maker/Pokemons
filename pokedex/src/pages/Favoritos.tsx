import { useEffect, useState } from "react";
import PokemonCard from "../components/PokemonCard";
import { getPokemonById } from "../services/pokemonService";

interface Pokemon {
    id: number;
    name: string;
    image: string;
    type: string;
}

function Favoritos() {

    const [favoritos, setFavoritos] = useState<Pokemon[]>([]);
    const [loading, setLoading] = useState(true);

    useEffect(() => {
        cargarFavoritos();
    }, []);

    const cargarFavoritos = async () => {
        const idsGuardados = JSON.parse(localStorage.getItem("favoritos") || "[]");

        const pokemonsFavoritos = await Promise.all(
            idsGuardados.map((id: number) => getPokemonById(String(id)))
        );

        setFavoritos(pokemonsFavoritos);
        setLoading(false);
    }

    if (loading) {
        return <h2>Cargando favoritos...</h2>
    }

    return (
        <div className="container mt-4">
            <h1>❤️ Mis Favoritos</h1>

            {favoritos.length === 0 && <p>Todavía no tienes pokémon favoritos.</p>}

            <div className="row">
                {favoritos.map(pokemon => (
                    <div className="col-md-3" key={pokemon.id}>
                        <PokemonCard
                            id={pokemon.id}
                            name={pokemon.name}
                            image={pokemon.image}
                            type={pokemon.type}
                        />
                    </div>
                ))}
            </div>
        </div>
    );
}

export default Favoritos;