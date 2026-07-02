import { useEffect, useState } from "react";

import PokemonCard from "../components/PokemonCard";

import { getPokemons } from "../services/pokemonService";

import Search from "../components/Search";

interface Pokemon {
    id: number;
    name: string;
    image: string;
    type: string;
}

function Home() {

    const pokemonsHardCoded = [
        {
            name: "Pikachu",
            type: "Electrico",
            image: "https://raw.githubusercontent.com/PokeAPI/sprites/master/sprites/pokemon/25.png"
        },

        {
            name: "Charmander",
            type: "Fuego",
            image: "https://raw.githubusercontent.com/PokeAPI/sprites/master/sprites/pokemon/4.png"
        }];

    const [pokemons, setPokemons] = useState<Pokemon[]>([]);


    const [loading, setLoading] = useState(true);

    const [busqueda, setBusqueda] = useState("");

    useEffect(() => {


        loadPokemon();


    }, []);



    const loadPokemon = async () => {


        const data = await getPokemons();


        setPokemons(data);


        setLoading(false);


    }

    const pokemonsFiltrados = pokemons.filter(pokemon =>
    pokemon.name.toLowerCase().includes(busqueda.toLowerCase())
);

    if (loading) {

        return <h2>Cargando pokemons...</h2>

    }



    return (

        <div className="container mt-4">


            <h1>
                🎮 Pokédex
            </h1>

<Search value={busqueda} onChange={setBusqueda} />

            <div className="row">


                {

                    pokemonsFiltrados.map(pokemon => (


                        <div
                            className="col-md-3" key={pokemon.id}
                        >


                            <PokemonCard
                            
                                id={pokemon.id}
                                name={pokemon.name}
                                image={pokemon.image}
                                type={pokemon.type}


                            />


                        </div>


                    ))


                }



            </div>


        </div>


    )


}


export default Home;