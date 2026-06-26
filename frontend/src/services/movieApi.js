import API from "./api";

export const getMovies = () => API.get("/movies");

export const getMovieById = (id) => API.get(`/movies/${id}`);