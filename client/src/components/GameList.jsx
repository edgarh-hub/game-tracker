function GameList({ games, updateGame, deleteGame, clearDatabase }) {
  return (
    <div className="mt-4">
      <div className="d-flex justify-content-between align-items-center mb-3">
        <h3 className="mb-0">My Games</h3>
        {games.length > 0 && (
          <button
            type="button"
            className="btn btn-outline-danger btn-sm"
            onClick={clearDatabase}
          >
            Clear All Games
          </button>
        )}
      </div>

      {games.length === 0 ? (
        <p className="text-muted">No games in your list yet.</p>
      ) : (
        <div className="list-group">
          {games.map((game) => (
            <div
              key={game.id}
              className="list-group-item d-flex flex-wrap justify-content-between align-items-center gap-2"
            >
              <div>
                <h5 className="mb-1">{game.title}</h5>
                <small className="text-muted">
                  Genre: {game.genre || "N/A"}
                </small>
              </div>

              <div className="d-flex align-items-center gap-2">
                <select
                  className="form-select form-select-sm w-auto"
                  value={game.status || ""}
                  onChange={(e) =>
                    updateGame(game.id, {
                      title: game.title,
                      genre: game.genre || "",
                      status: e.target.value,
                    })
                  }
                >
                  <option value="">Wishlist</option>
                  <option value="Not Started">Not Started</option>
                  <option value="Started">Started</option>
                  <option value="Completed">Completed</option>
                </select>

                <button
                  type="button"
                  className="btn btn-outline-danger btn-sm"
                  onClick={() => deleteGame(game.id)}
                >
                  Delete
                </button>
              </div>
            </div>
          ))}
        </div>
      )}
    </div>
  );
}

export default GameList;
