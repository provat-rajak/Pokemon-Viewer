import Pokemon from '../Pokemon/Pokemon.jsx';
import "./PokemonList.css"
import usePokemonList from '../../hooks/usePokemonList.js';

function PokemonList() {

    const {pokemonListState,setPokemonListState} = usePokemonList("https://pokeapi.co/api/v2/pokemon")

    return (       
        <div className='pokemoList'>
            <div className='pokemonDisplay'> 
                {(pokemonListState.isLoading) ? "Loading..." : pokemonListState.pokemonList.map((p) => <Pokemon name={p.name} image={p.image} key={p.id} id={p.id}/>)}
            </div>
            <div className='controlls'>
                <button disabled={pokemonListState.prevUrl===null} onClick={()=>setPokemonListState({...pokemonListState,Pokedex_url:pokemonListState.prevUrl})}>prev</button>
                <button disabled={pokemonListState.nextUrl===null} onClick={()=>setPokemonListState({...pokemonListState,Pokedex_url:pokemonListState.nextUrl})}>next</button>
            </div>
        </div>
    )
}
export default PokemonList
