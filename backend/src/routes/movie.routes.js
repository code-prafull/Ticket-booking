const express = require("express");

const {
  getAllMovies,
  addMovie,
  getMovieById,
} = require("../controllers/movie.controller");

const router = express.Router();

router.get("/", getAllMovies);
router.post("/", addMovie);
router.get("/:id", getMovieById);

module.exports = router;