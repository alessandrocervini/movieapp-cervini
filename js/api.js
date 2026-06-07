import { TMDB_TOKEN } from './configure.js';


const options = {
  method: 'GET',
  headers: {
    accept: 'application/json',
    Authorization: `Bearer ${TMDB_TOKEN}` 
  }
};

export const fetchFromTMDB = async (endpoint) => {
    const url = `https://api.themoviedb.org/3${endpoint}?language=it-IT&page=1`;

   try {
        const res = await fetch(url, options);
        
        if (!res.ok) {
            throw new Error(`Errore del server: ${res.status}`);
        }
        
        const data = await res.json();
        return data.results;
        
    } catch (err) {

        console.error("Errore in api.js:", err.message);
        
        return []; 
    }
};

export const fetchDetailFromTMDB = async (endpoint) => {
    const cleanEndpoint = endpoint.startsWith('/') ? endpoint : `/${endpoint}`;
    const url = `https://api.themoviedb.org/3${cleanEndpoint}?language=it-IT`;

    try {
        const res = await fetch(url, options);
        
        if (!res.ok) {
            throw new Error(`Errore server: ${res.status}`);
        }
        
        const data = await res.json();
        return data;
        
    } catch (err) {
        console.error("Errore", err.message);
        return null;
    }
};