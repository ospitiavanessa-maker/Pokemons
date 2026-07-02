import { useEffect, useState } from "react";
import { useParams } from "react-router-dom";
import { getPokemonById } from "../services/pokemonService";

interface PokemonDetalle {
    id: number;
    name: string;
    image: string;
    type: string;
    height: number;
    weight: number;
    abilities: string[];
}

function PokemonDetail() {

    const { id } = useParams();
    const [pokemon, setPokemon] = useState<PokemonDetalle | null>(null);
    const [loading, setLoading] = useState(true);

    useEffect(() => {
        loadPokemon();
    }, [id]);

    const loadPokemon = async () => {
        const data = await getPokemonById(id!);
        setPokemon(data);
        setLoading(false);
    }

    if (loading) {
        return <h2>Cargando...</h2>
    }

    if (!pokemon) {
        return <h2>No se encontró el pokémon</h2>
    }

    return (
        <div className="container mt-4">
            <h1>{pokemon.name}</h1>
            <img src={pokemon.image} alt={pokemon.name} />
            <p>Tipo: {pokemon.type}</p>
            <p>Altura: {pokemon.height}</p>
            <p>Peso: {pokemon.weight}</p>
            <p>Habilidades: {pokemon.abilities.join(", ")}</p>
        </div>
    );
}

export default PokemonDetail;