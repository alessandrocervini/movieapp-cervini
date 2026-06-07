import{ fetchFromTMDB } from './api.js';

const container = document.getElementById('movie-container');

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

    const descrElement = document.createElement('div');
    descrElement.className = 'movie-description';
    descrElement.textContent = movie.overview;

    card.appendChild(posterElement);
    card.appendChild(titleElement);
    card.appendChild(dateElement);
    card.appendChild(descrElement);

    card.addEventListener('click', () => {
    window.location.href = `details.html?id=${movie.id}&type=movie`;
});

    return card;
};

fetchFromTMDB('/movie/popular').then(movies => {
    container.innerHTML = '';
    
    movies.forEach(movie => {
        try{
            const card = createMovieCard(movie);
            container.appendChild(card);
        } catch (err) {
            console.error("Errore", movie.title, err);
        }
    });
});