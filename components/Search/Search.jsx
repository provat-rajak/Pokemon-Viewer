import React, { useState } from 'react'
import './Search.css'

function Search({updateSearchTerm}){
  return (
    <div>
      <input 
      type="text"
      placeholder='Pokemon name....'
      id='pokemon-name-search'
      onChange={(e)=>updateSearchTerm(e.target.value)}
      />
    </div>
  )
}

export default Search
