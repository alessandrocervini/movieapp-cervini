import { fetchDetailFromTMDB } from './api.js';

const container = document.getElementById('details-container');

const createDetailCard = (item, mediaType) => {
    const card = document.createElement('div');
    card.className = 'detail-card'; 
    
    // parte sinistra  
    const posterAside = document.createElement('aside');
    posterAside.className = 'poster-column';

    const posterElement = document.createElement('img');
    posterElement.className = 'detail-poster';

    if (item.poster_path) {
        posterElement.src = `https://image.tmdb.org/t/p/w500${item.poster_path}`;
    } else {
        posterElement.src = 'https://via.placeholder.com/300x450?text=No+Cover';
    }

    if (item.title) {
        posterElement.alt = item.title;
    } else {
        posterElement.alt = item.name;
    }
    
    posterAside.appendChild(posterElement);
    card.appendChild(posterAside); 


    // parte destra
    const infoSection = document.createElement('section');
    infoSection.className = 'info-column';

    const titleElement = document.createElement('h1');
    titleElement.className = 'detail-title';
    if (item.title) {
        titleElement.textContent = item.title;
    } else {
        titleElement.textContent = item.name;
    }

    const dateElement = document.createElement('div');
    dateElement.className = 'detail-category';
    
    if (mediaType === 'movie') {
        if (item.release_date) {
            dateElement.textContent = `Uscita: ${item.release_date}`;
        } else {
            dateElement.textContent = 'Uscita: Data non disponibile';
        }
    } else {
        if (item.first_air_date) {
            dateElement.textContent = `Uscita: ${item.first_air_date}`;
        } else {
            dateElement.textContent = 'Uscita: Data non disponibile';
        }
    }

    const ratingElement = document.createElement('div');
    ratingElement.className = 'detail-rating';
    
    if (item.vote_average !== undefined && item.vote_average !== null && item.vote_average !== '') {
        const votoNumero = Number(item.vote_average);
        const votoFormattato = votoNumero.toFixed(1);
        ratingElement.textContent = `Voto: ⭐ ${votoFormattato}/10`;
    } else {
        ratingElement.textContent = 'Voto: ⭐ N.D.';
    }

    const descrElement = document.createElement('div');
    descrElement.className = 'detail-description';
    
    if (item.overview) {
        descrElement.textContent = item.overview;
    } else {
        descrElement.textContent = 'Nessuna trama disponibile per questo titolo.';
    }

    infoSection.appendChild(titleElement);
    infoSection.appendChild(dateElement);
    infoSection.appendChild(ratingElement);
    infoSection.appendChild(descrElement);

    card.appendChild(infoSection);

    return card;
};

document.addEventListener('DOMContentLoaded', () => {
    const urlParams = new URLSearchParams(window.location.search);
    const id = urlParams.get('id');
    const type = urlParams.get('type');

    console.log("DOM Pronto - ID:", id, "Type:", type);

    if (id && type && container) {
        const endpoint = `${type}/${id}`;
        console.log("Tentativo di fetch verso l'endpoint:", endpoint);
        
        setTimeout(() => {
            fetchDetailFromTMDB(endpoint)
                .then(data => {
                    console.log("Risposta ricevuta con successo da TMDB:", data);
                    
                    if (data) {
                        container.innerHTML = '';
                        const detailCard = createDetailCard(data, type);
                        container.appendChild(detailCard);
                    } else {
                        container.innerHTML = "<p class='error-msg'>Dettagli non trovati.</p>";
                    }
                })
                .catch(err => {
                    console.error("Errore", err);
                    container.innerHTML = "<p class='error-msg'>Errore nel caricamento dei dati </p>";
                });
        }, 100);

    } else {
        if (container) {
            container.innerHTML = "<p class='error-msg'>Errore</p>";
        }
    }
});