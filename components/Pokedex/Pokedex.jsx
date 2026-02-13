import React, { useState } from 'react';
import Search from '../Search/Search';
import './Pokedex.css';
import PokemonList from '../PokemonList/PokemonList';


function Pokedex() {
  const [searchTerm,setSearchTerm] = useState("")
  return (
    <div className='pokedex' >
      <Search updateSearchTerm={setSearchTerm}/>
     {(searchTerm.length === 0)? <PokemonList/> : ""}
    </div>
  )
}

export default Pokedex;
