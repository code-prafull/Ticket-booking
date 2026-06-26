require("dotenv").config();

const app = require("./src/app");

const PORT = process.env.PORT || 3000;

app.listen(PORT, () => {
  console.log(`Server running on ${PORT}`);
  console.log(
    "TMDB Token:",
    process.env.TMDB_READ_ACCESS_TOKEN ? "Loaded ✅" : "Not Loaded ❌"
  );
});