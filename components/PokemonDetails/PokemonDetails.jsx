import axios from 'axios';
import React, { useEffect, useState } from 'react'
import { useParams } from 'react-router'
import "./PokemonDetails.css"

const PokemonDetails = () => {
  const {id} = useParams();
  const [pokemon,setPokemon] = useState({})
  const pokeurl="https://pokeapi.co/api/v2/pokemon/" + id;


  async function Download() {
    const response = await axios.get(pokeurl) 
    
    setPokemon({
      name:response.data.name,
      image: response.data.sprites.other.dream_world.front_default,
      weight:response.data.weight,
      height:response.data.height,
      types:response.data.types.map((t)=>t.type.name)
    })
    }  
  useEffect(()=>{
    Download()
  },[])
  return (
    <div className='pokemonDetails'>
      <img src={pokemon.image} alt="" className="pokemonImage" />
      <div className="pokemonName">
        Name : {pokemon.name}
      </div>
      <div>Height : {pokemon.height} <br/>
      Weight : {pokemon.weight}</div>
      <div className="pokemonTypes">
        {pokemon.types && pokemon.types.map((t)=> <div key={t}>{t}-Type</div>)}
      </div>
    </div>
  )
}

export default PokemonDetails
