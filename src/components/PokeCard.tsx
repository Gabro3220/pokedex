import { useEffect, useState } from "react";
import type { Pokemon } from "../types/pokemon";
import "./PokeCard.css";

const FAVORITES_STORAGE_KEY = "pokedex-favorites";

function readFavoriteFromStorage(name: string): boolean {
  try {
    const raw = localStorage.getItem(FAVORITES_STORAGE_KEY);
    if (!raw) return false;
    const map = JSON.parse(raw) as Record<string, boolean>;
    return !!map[name.toLowerCase()];
  } catch {
    return false;
  }
}

type PokeCardProps = {
  pokemon: Pokemon;
};

export default function PokeCard({ pokemon }: PokeCardProps) {
  const [favorito, setFavorito] = useState(() =>
    readFavoriteFromStorage(pokemon.name)
  );

  useEffect(() => {
    setFavorito(readFavoriteFromStorage(pokemon.name));
  }, [pokemon.name]);

  useEffect(() => {
    try {
      const raw = localStorage.getItem(FAVORITES_STORAGE_KEY);
      let map: Record<string, boolean> = {};
      if (raw) map = JSON.parse(raw) as Record<string, boolean>;
      map[pokemon.name.toLowerCase()] = favorito;
      localStorage.setItem(FAVORITES_STORAGE_KEY, JSON.stringify(map));
    } catch {
      /* ignore storage errors */
    }
  }, [favorito, pokemon.name]);

  const alternarFavorito = () => setFavorito((f) => !f);

  return (
    <div className="pokecard">
      <div className="pokecard-header">
        <h3 className="pokecard-name">
          {favorito && <span className="pokecard-star" aria-hidden>⭐</span>}
          <span>{pokemon.name}</span>
        </h3>
        <button
          type="button"
          className={`pokecard-fav-btn ${favorito ? "pokecard-fav-btn--active" : ""}`}
          onClick={alternarFavorito}
          aria-pressed={favorito}
        >
          {favorito ? "★ Favorito" : "☆ Favoritar"}
        </button>
      </div>

      {pokemon.sprites.front_default && (
        <img
          src={pokemon.sprites.front_default}
          alt={pokemon.name}
          className="pokecard-image"
        />
      )}
      <p className="pokecard-stat">
        <strong>Altura:</strong> {pokemon.height * 10} cm
      </p>
      <p className="pokecard-stat">
        <strong>Peso:</strong> {pokemon.weight / 10} kg
      </p>
      <p className="pokecard-stat">
        <strong>Tipos:</strong>{" "}
        {pokemon.types.map((t) => t.type.name).join(" / ")}
      </p>
    </div>
  );
}
