import axios from 'axios';
// Se crea una instancia de axios como configuracion base
const api = axios.create({
  baseURL: 'https://www.omdbapi.com/', // URL
  params: {
    apikey: '5f636ae1', // API Key
  },
});

export default api;