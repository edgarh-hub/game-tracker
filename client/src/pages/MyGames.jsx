import { useState, useEffect } from "react";
import GameForm from "../components/GameForm";
import GameList from "../components/GameList";

const API_URL = import.meta.env.VITE_API_URL || "http://localhost:3001";
function MyGames() {
  const [games, setGames] = useState([]);
  const [title, setTitle] = useState("");
  const [genre, setGenre] = useState("");
  const [status, setStatus] = useState("");

  useEffect(() => {
    fetch(`${API_URL}/api/games`)
      .then((res) => res.json())
      .then((data) => setGames(data))
      .catch((err) => console.log(err));
  }, []);

  const addGame = async (e) => {
    e.preventDefault();
    if (!title.trim()) return;

    try {
      await fetch(`${API_URL}/api/games`, {
        method: "POST",
        headers: { "Content-Type": "application/json" },
        body: JSON.stringify({ title, genre, status }),
      });

      setTitle("");
      setGenre("");
      setStatus("");

      const res = await fetch(`${API_URL}/api/games`);
      const data = await res.json();
      setGames(data);
    } catch (err) {
      console.error(err);
    }
  };

  const updateGame = async (id, updatedGame) => {
    try {
      await fetch(`${API_URL}/api/games/${id}`, {
        method: "PUT",
        headers: { "Content-Type": "application/json" },
        body: JSON.stringify(updatedGame),
      });

      const res = await fetch(`${API_URL}/api/games`);
      const data = await res.json();
      setGames(data);
    } catch (err) {
      console.error("YO! You got an error updating the game G", err);
    }
  };

  const deleteGame = async (id) => {
    try {
      await fetch(`${API_URL}/api/games/${id}`, {
        method: "DELETE",
      });

      setGames((prev) => prev.filter((game) => game.id !== id));
    } catch (err) {
      console.error("Yo! you got an error deleting the game:", err);
    }
  };

  const clearDatabase = async () => {
    if (!window.confirm("Are you sure you want to clear all games?")) return;

    try {
      await fetch(`${API_URL}/api/games`, {
        method: "DELETE",
      });
      setGames([]);
    } catch (err) {
      console.error("Error clearing database:", err);
    }
  };

  return (
    <div>
      <div className="container py-5">
        <h1 className="mb-4 text-center">Game Tracker & wishlist</h1>
        <GameForm
          title={title}
          setTitle={setTitle}
          genre={genre}
          setGenre={setGenre}
          status={status}
          setStatus={setStatus}
          addGame={addGame}
        />
        <GameList
          games={games}
          clearDatabase={clearDatabase}
          deleteGame={deleteGame}
          updateGame={updateGame}
        />
      </div>
    </div>
  );
}

export default MyGames;
