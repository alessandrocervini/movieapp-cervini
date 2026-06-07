import{ fetchFromTMDB } from './api.js';

const moviesContainer = document.getElementById('movies-home-container');
const seriesContainer = document.getElementById('series-home-container');

const createMovieCard = (movie) => {
    const card = document.createElement('div');
    card.className = 'movie-card'; 
    
    const posterElement = document.createElement('img');
    posterElement.className = 'movie-poster';
    posterElement.src = `https://image.tmdb.org/t/p/w500${movie.poster_path}`;
    posterElement.alt = movie.title;
    
    const titleElement = document.createElement('div');
    titleElement.className = 'movie-title';
    titleElement.textContent = movie.title; 

    const dateElement = document.createElement('div');
    dateElement.className = 'movie-category';
    dateElement.textContent = `Uscita: ${movie.release_date}`;

    const ratingElement = document.createElement('div');
    ratingElement.className = 'movie-rating';
    ratingElement.textContent = `Voto: ${movie.vote_average.toFixed(1)}`;

    card.appendChild(posterElement);
    card.appendChild(titleElement);
    card.appendChild(dateElement);
    card.appendChild(ratingElement);

    card.addEventListener('click', () => {
    window.location.href = `details.html?id=${movie.id}&type=movie`;
});

    return card;
};

const createSeriesCard = (series) => {
    const card = document.createElement('div');
    card.className = 'movie-card'; 
    
    const posterElement = document.createElement('img');
    posterElement.className = 'movie-poster';
    posterElement.src = `https://image.tmdb.org/t/p/w500${series.poster_path}`;
    posterElement.alt = series.name;
    
    const titleElement = document.createElement('div');
    titleElement.className = 'movie-title';
    titleElement.textContent = series.name;

    const dateElement = document.createElement('div');
    dateElement.className = 'movie-category';
    dateElement.textContent = `Uscita: ${series.first_air_date}`;

    const ratingElement = document.createElement('div');
    ratingElement.className = 'movie-rating';
    ratingElement.textContent = `Voto: ${series.vote_average.toFixed(1)}`;

    card.appendChild(posterElement);
    card.appendChild(titleElement);
    card.appendChild(dateElement);
    card.appendChild(ratingElement);

        card.addEventListener('click', () => {
    window.location.href = `details.html?id=${series.id}&type=tv`;
});

    return card;
}

Promise.all([
    fetchFromTMDB('/movie/now_playing'),
    fetchFromTMDB('/tv/popular')
])
.then(([movies, series]) => {

    if (moviesContainer) {
        moviesContainer.innerHTML = ''; 
        
        if (movies && movies.length > 0) {
            movies.slice(0, 6).forEach(movie => {
               try {
                    const card = createMovieCard(movie);
                    moviesContainer.appendChild(card);
                } catch (movieError) {
                    console.error("Errore", movie.title, movieError);
                }
            });
        } else {
            moviesContainer.innerHTML = '<p style="color: gray; padding-left: 40px;">Nessun film disponibile al momento.</p>';
        }
    }

    if (seriesContainer) {
        seriesContainer.innerHTML = '';
        
        if (series && series.length > 0) {
            series.slice(0, 6).forEach(item => {
                try {
                    const card = createSeriesCard(item);
                    seriesContainer.appendChild(card);
                } catch (seriesError) {
                    console.error("Errore", item.name, seriesError);
                }
            });
        } else {
            seriesContainer.innerHTML = '<p style="color: gray; padding-left: 40px;">Nessuna serie TV disponibile al momento.</p>';
        }
    }
})
.catch(err => {
    console.error("Errore durante il caricamento dei dati della Home:", err);
});