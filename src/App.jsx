import { useState, useEffect } from "react";

function App() {
  const [nome, setNome] = useState("");
  const [busca, setBusca] = useState("");
  const [pokemon, setPokemon] = useState(null);
  const [carregando, setCarregando] = useState(false);
  const [erro, setErro] = useState("");

  function iniciarBusca() {
    const texto = nome.trim().toLowerCase();
    if (!texto) return;
    setBusca(texto);
  }

  useEffect(() => {
    if (!busca) return;

    setCarregando(true);
    setErro("");
    setPokemon(null);

    fetch(`https://pokeapi.co/api/v2/pokemon/${busca}`)
      .then((resposta) => {
        if (!resposta.ok) {
          throw new Error("Pokémon não encontrado");
        }
        return resposta.json();
      })
      .then((dados) => {
        setPokemon(dados);
      })
      .catch(() => {
        setErro("Pokémon não encontrado. Tente novamente.");
        setPokemon(null);
      })
      .finally(() => {
        setCarregando(false);
      });
  }, [busca]);

  return (
    <div className="container">
      <h1 className="titulo">Minha Pokédex</h1>

      <div className="area-busca">
        <input
          className="input-busca"
          value={nome}
          onChange={(evento) => setNome(evento.target.value)}
          onKeyDown={(evento) => {
            if (evento.key === "Enter") iniciarBusca();
          }}
          placeholder="Digite o nome do Pokémon"
        />
        <button className="botao-buscar" onClick={iniciarBusca}>
          Buscar
        </button>
      </div>

      <p className="texto-digitado">Digitando: {nome}</p>

      {carregando && <p className="carregando">Carregando...</p>}

      {erro && <p className="erro">{erro}</p>}

      {pokemon && (
        <div className="cartao">
          <span className="numero">
            #{String(pokemon.id).padStart(3, "0")}
          </span>
          <h2 className="nome-pokemon">{pokemon.name}</h2>
          <img
            className="imagem-pokemon"
            src={pokemon.sprites.front_default}
            alt={pokemon.name}
          />
          <p className="info">
            <strong>Tipo:</strong>{" "}
            {pokemon.types.map((item) => item.type.name).join(", ")}
          </p>
          <p className="info">
            <strong>Altura:</strong> {pokemon.height / 10} m
          </p>
          <p className="info">
            <strong>Peso:</strong> {pokemon.weight / 10} kg
          </p>
        </div>
      )}
    </div>
  );
}

export default App;