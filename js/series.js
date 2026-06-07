import{ fetchFromTMDB } from './api.js';

const container = document.getElementById('movie-container');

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
    
    const descrElement = document.createElement('div');
    descrElement.className = 'movie-description';
    descrElement.textContent = series.overview;

    card.appendChild(posterElement);
    card.appendChild(titleElement);
    card.appendChild(dateElement);
    card.appendChild(descrElement);

    card.addEventListener('click', () => {
    window.location.href = `details.html?id=${series.id}&type=tv`;
});

    return card;
};

fetchFromTMDB('/tv/top_rated').then(series => {
    container.innerHTML = '';
    
    series.forEach(series => {
        try{
            const card = createSeriesCard(series);
            container.appendChild(card);
        } catch (err) {
            console.error("Errore", series.name, err);
        }
    });
});