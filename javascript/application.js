import Mustache from "mustachejs";

const results = document.getElementById('results')
const template = document.getElementById('movieTemplate').innerHTML // string

fetch('https://www.omdbapi.com/?s=harry%20potter&apikey=adf1f2d7')
  .then(response => response.json())
  .then((data) => {
    data.Search.forEach((movie) => {
      const output = Mustache.render(template, movie)
      results.insertAdjacentHTML('beforeend', output)
    })
  })
