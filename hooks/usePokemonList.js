import axios from "axios";
import { useState,useEffect } from "react";


function usePokemonList(url){

  const [pokemonListState,setPokemonListState] = useState({
        pokemonList:[],
        isLoading:true,
        Pokedex_url:url,
        nextUrl:"",
        prevUrl:""
    })

    async function download() {
        setPokemonListState((state)=>({
            ...state,
            isLoading:true
        }))
        const response = await axios.get(pokemonListState.Pokedex_url) //this download list of 20 pokemons
        
        const pokeResult = response.data.results;
        
        setPokemonListState((state)=>({
            ...state,
            nextUrl:response.data.next,
            prevUrl:response.data.previous
        }))

        const pokemonPromise = pokeResult.map((pokemon) => axios.get(pokemon.url))
        const pokemonData = await axios.all(pokemonPromise)
        const res = pokemonData.map((pokeData) => {
            return {
                name: pokeData.data.name,
                image: pokeData.data.sprites.other.dream_world.front_default,
                type: pokeData.data.types,
                id: pokeData.data.id
            };
        })
        

        setPokemonListState((state)=>({
            ...state,
            pokemonList:res,
            isLoading:false
        })) 
    }
    console.log(pokemonListState);
    
    useEffect(() => {
        download();
    }, [pokemonListState.Pokedex_url])

  return{
    pokemonListState,
    setPokemonListState,
  }

}

export default usePokemonList