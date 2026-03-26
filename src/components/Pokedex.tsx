import { useEffect, useState } from "react";
import type { Pokemon } from "../types/pokemon";
import PokeCard from "./PokeCard";
import "./Pokedex.css";

type PokemonEntry = {
  id: string;
  pokemon: Pokemon;
};

function tituloNome(nome: string): string {
  return nome.charAt(0).toUpperCase() + nome.slice(1).toLowerCase();
}

export default function Pokedex() {
  const [nome, setNome] = useState("");
  const [carregando, setCarregando] = useState(false);

  const [pokemons, setPokemons] = useState<PokemonEntry[]>([]);
  const [erro, setErro] = useState("");

  useEffect(() => {
    if (pokemons.length === 0) return;
    const maisRecente = pokemons[0];
    console.log(
      `Pokémon ${tituloNome(maisRecente.pokemon.name)} carregado com sucesso!`
    );
  }, [pokemons]);

  const buscarPokemon = async () => {
    if (!nome.trim()) return;

    setCarregando(true);
    setErro("");

    try {
      const resposta = await fetch(
        `https://pokeapi.co/api/v2/pokemon/${nome.toLowerCase()}`
      );
      if (!resposta.ok) throw new Error("Pokémon não encontrado");

      const dados: Pokemon = await resposta.json();
      setPokemons((prev) => [
        { id: crypto.randomUUID(), pokemon: dados },
        ...prev,
      ]);
    } catch {
      setErro("Pokémon não encontrado 😢");
    } finally {
      setCarregando(false);
    }
  };

  return (
    <div className="pokedex-page">
      <div className="pokedex-container">
        <h2 className="pokedex-title">🔎 Pokédex</h2>
        <p className="pokedex-subtitle">
          Busque vários Pokémon em sequência — cada resultado aparece abaixo.
        </p>

        <div className="pokedex-search">
          <input
            className="pokedex-input"
            type="text"
            placeholder="Digite o nome do Pokémon"
            value={nome}
            onChange={(e) => setNome(e.target.value)}
            onKeyDown={(e) => e.key === "Enter" && buscarPokemon()}
          />
          <button
            type="button"
            className="pokedex-button"
            onClick={buscarPokemon}
            disabled={carregando}
          >
            Buscar
          </button>
        </div>

        {carregando && <p className="pokedex-loading">Carregando...</p>}
        {erro && <p className="pokedex-error">{erro}</p>}

        {pokemons.length > 0 && (
          <ul className="pokedex-grid">
            {pokemons.map(({ id, pokemon }) => (
              <li key={id} className="pokedex-grid-item">
                <PokeCard pokemon={pokemon} />
              </li>
            ))}
          </ul>
        )}
      </div>
    </div>
  );
}
