import React, { useState, useEffect } from 'react'
import style from '../styles/Search.module.css'

const url = "https://api.spoonacular.com/recipes/complexSearch";
const API_KEY = import.meta.env.VITE_API_KEY;

const Search = ({ foodItems, setFoodItems }) => {
  const [query, setQuery] = useState("");
  const [search, setSearch] = useState("");

  const handleSubmit = (e) => {
    e.preventDefault();
    setQuery(search);
    setSearch("");
  };

  // syntax of useEffect hook.
  useEffect(() => {
    const fetchFood = async () => {
      const res = await fetch(`${url}?query=${query}&apiKey=${API_KEY}`);
      const data = await res.json();
      setFoodItems(data.results);
    };
    fetchFood();
  }, [query]); // whenever the query useState changed the useEffect will run

  return (
    <div className={style.container}>
      <form onSubmit={(e) => handleSubmit(e)} action="submit">
        <input
          className={style.input}
          onChange={(e) => setSearch(e.target.value)}
          type="text" value={search}
          placeholder='Enter your food.....' />
        <button>Search</button>
      </form>
    </div>
  )
}

export default Search