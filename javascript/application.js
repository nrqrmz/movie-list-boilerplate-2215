import Mustache from "mustachejs";

const results = document.getElementById('results')
const template = document.getElementById('movieTemplate').innerHTML // string

fetch('https://www.omdbapi.com/?s=harry%20potter&apikey=adf1f2d7')
  .then(response => response.json())
  .then((data) => {
    const movies = { movies: data.Search }
    results.innerHTML = Mustache.render(template, movies)
    // results.innerHTML = Mustache.render(template, { movies: data.Search })
  })
