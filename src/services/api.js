import axios from "axios";
// base da URL: https://api.themoviedb.org/3/
//url da api: movie/now_playing?api_key=5037e0a5612ab2bad0407d96f5459b2a

const api = axios.create({
  baseURL: "https://api.themoviedb.org/3/",
});

export default api;
