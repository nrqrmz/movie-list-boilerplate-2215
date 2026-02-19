const results = document.getElementById('results')


fetch('https://www.omdbapi.com/?s=harry%20potter&apikey=adf1f2d7')
  .then(response => response.json())
  .then((data) => {
    data.Search.forEach((movie) => {
      const movieCard = `<div class='col-3'>
        <div class="card">
          <img src="${movie.Poster}" class="card-img-top" alt="Harry Potter and the Chamber of Secrets">
          <div class="card-body">
            <h2 class="card-title">${movie.Title}</h2>
            <p class="card-text">${movie.Year}</p>
            <a href="https://www.imdb.com/title/${movie.imdbID}" class="btn btn-primary" target="_blank">Go on IMDB</a>
          </div>
        </div>
      </div>`

      results.insertAdjacentHTML('beforeend', movieCard)
    })
  })
