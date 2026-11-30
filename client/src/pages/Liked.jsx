import { useState, useEffect } from "react";

const LIKED_STORAGE_KEY = "likedGames";

function Liked() {
  const [likedGames, setLikedGames] = useState(() => {
    try {
      const saved = localStorage.getItem(LIKED_STORAGE_KEY);
      return saved ? JSON.parse(saved) : [];
    } catch {
      return [];
    }
  });

  useEffect(() => {
    localStorage.setItem(LIKED_STORAGE_KEY, JSON.stringify(likedGames));
  }, [likedGames]);

  const removeLiked = (id) => {
    setLikedGames((prev) => prev.filter((game) => game.id !== id));
  };

  const clearLiked = () => {
    setLikedGames([]);
  };

  return (
    <div className="container py-5">
      <div className="d-flex justify-content-between align-items-center mb-4">
        <h1 className="mb-0">Liked Games</h1>
        {likedGames.length > 0 && (
          <button
            type="button"
            className="btn btn-outline-danger btn-sm"
            onClick={clearLiked}
          >
            Clear Liked
          </button>
        )}
      </div>

      {likedGames.length === 0 ? (
        <p className="text-muted">
          No liked games yet. Go to Discover and click Like on any game.
        </p>
      ) : (
        <div className="row g-4">
          {likedGames.map((game) => (
            <div className="col-md-4 col-lg-3" key={game.id}>
              <div className="card h-100 bg-dark text-light border-secondary">
                {game.background_image && (
                  <img
                    src={game.background_image}
                    className="card-img-top"
                    alt={game.name}
                    style={{ height: "180px", objectFit: "cover" }}
                  />
                )}
                <div className="card-body d-flex flex-column">
                  <h5 className="card-title fs-6">{game.name}</h5>
                  {game.genres && (
                    <p className="text-muted small mb-2">{game.genres}</p>
                  )}
                  <button
                    type="button"
                    className="mt-auto btn btn-outline-danger btn-sm"
                    onClick={() => removeLiked(game.id)}
                  >
                    Remove
                  </button>
                </div>
              </div>
            </div>
          ))}
        </div>
      )}
    </div>
  );
}

export default Liked;
