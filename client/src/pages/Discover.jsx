import { useState, useEffect } from "react";

const LIKED_STORAGE_KEY = "likedGames"; // this will allow me to like the games on the discover page so they go to the liked page.
function Discover() {
  const [games, setGames] = useState([]);
  const [loading, setLoading] = useState(true);
  const [searchQuery, setSearchQuery] = useState("");
  const [likedGames, setLikedGames] = useState(() => {
    try {
      const saved = localStorage.getItem(LIKED_STORAGE_KEY);
      return saved ? JSON.parse(saved) : [];
    } catch {
      return [];
    }
  }); // this block lets the liked games go into my sotarge so they show in the liked page.

  const API_KEY = import.meta.env.VITE_RAWG_API_KEY; // my api key from RAWG

  useEffect(() => {
    localStorage.setItem(LIKED_STORAGE_KEY, JSON.stringify(likedGames));
  }, [likedGames]);

  const fetchGames = async (query = "") => {
    setLoading(true);
    try {
      // so the ordering should let me find games easier
      let url = `https://api.rawg.io/api/games?key=${API_KEY}`;
      if (query) {
        // so this should let me only pull the names that match
        url += `&search=${encodeURIComponent(query)}`;
      }

      const res = await fetch(url);
      const data = await res.json();
      setGames(data.results || []);
    } catch (err) {
      console.log("ERR:", err);
    } finally {
      setLoading(false);
    }
  };

  useEffect(() => {
    fetchGames();
  }, []);

  const toggleLike = (game) => {
    setLikedGames((prev) => {
      const exists = prev.some((item) => item.id === game.id);
      if (exists) {
        return prev.filter((item) => item.id !== game.id);
      }
      return [
        ...prev,
        {
          id: game.id,
          name: game.name,
          background_image: game.background_image,
          genres: game.genres ? game.genres.map((g) => g.name).join(", ") : "",
          rating: game.rating,
        },
      ];
    });
  };

  return (
    <div className="container py-5">
      <h1 className="mb-4 text-center">Discover Games</h1>

      <form
        onSubmit={(e) => {
          e.preventDefault();
          fetchGames(searchQuery);
        }}
        className="input-group mb-5"
      >
        <input
          type="text"
          className="form-control"
          placeholder="Search games..."
          value={searchQuery}
          onChange={(e) => setSearchQuery(e.target.value)}
        />
        <button className="btn btn-primary" type="submit">
          Search
        </button>
      </form>

      {loading ? (
        <div className="text-center text-white">Loading... please work...</div>
      ) : (
        <div className="row g-4">
          {games.map((game) => {
            const isLiked = likedGames.some((item) => item.id === game.id);
            return (
              <div className="col-md-4 col-lg-3" key={game.id}>
                <div className="card h-100 bg-dark text-light border-secondary">
                  <img
                    src={game.background_image}
                    className="card-img-top"
                    alt={game.name}
                    style={{ height: "180px", objectFit: "cover" }}
                  />
                  <div className="card-body d-flex flex-column">
                    <h5 className="card-title fs-6 fw-bold">{game.name}</h5>
                    <button
                      type="button"
                      className={`mt-auto btn btn-sm ${
                        isLiked ? "btn-danger" : "btn-outline-light"
                      }`}
                      onClick={() => toggleLike(game)}
                    >
                      {isLiked ? "Liked" : "❤️ Like"}
                    </button>
                  </div>
                </div>
              </div>
            );
          })}
        </div>
      )}
    </div>
  );
}

export default Discover;
