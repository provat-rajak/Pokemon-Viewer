import React from 'react'
import "./Pokemon.css"
import { Link } from 'react-router-dom'

function Pokemon({name,image,id}) {
  return (
    <div className='pokemon'>
      <Link to={`/pokemon/${id}`}>
      <div className='pokemonName'>{name.toUpperCase()}</div>
      <div><img src={image} alt="PokemonImage" /></div>
      </Link>
    </div>
    
  )
}

export default Pokemon
