const results = document.getElementById('results')
const template = document.getElementById('movieTemplate')

fetch('https://www.omdbapi.com/?s=harry%20potter&apikey=adf1f2d7')
  .then(response => response.json())
  .then((data) => {
    data.Search.forEach((movie) => {
      const clone = template.content.cloneNode(true)

      clone.querySelector('.card-title').innerText = movie.Title
      clone.querySelector('p').innerText = movie.Year
      clone.querySelector('img').src = movie.Poster
      clone.querySelector('a').href = `https://www.imdb.com/title/${movie.imdbID}`

      results.appendChild(clone)
    })
  })
