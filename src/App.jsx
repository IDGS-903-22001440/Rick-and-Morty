import React, { useEffect, useState } from "react";
import imagenRickMorty from "./img/rick-morty.png";
import "./App.css";
import Characters from "./components/Characters";
import Busqueda from "./components/Busqueda";

const App = () => {
  //Definimos un estado para almacenar los datos de los personajes
  const [characters, setCharacters] = useState(null);
  const [pagina, setPagina] = useState(1);
  const [character, setCharacter] = useState([]);
  const [nombre, setNombre] = useState(null);

  const regApi = async () => {
    //Realizamos la petición a la API
    const api = await fetch(
      "https://rickandmortyapi.com/api/character?page=" + pagina
    );

    const charactersApi = await api.json();
    setCharacters(charactersApi.results);
  };

  const buscApi = async () => {
    try {
      const api = await fetch(
        "https://rickandmortyapi.com/api/character/?name=" + nombre
      );

      if (!api.ok) {
        // Si la respuesta no es 200, entramos aquí
        throw new Error("Personaje no encontrado");
      }

      const characterApi = await api.json();
      setCharacter(characterApi.results); // Solo se actualiza si todo va bien
    } catch (error) {
      // Aquí puedes poner un aviso, alert o estado para mostrar mensaje
      console.log("Error:", error.message);
      alert("No se encontró el personaje");
    }
  };

  useEffect(() => {
    regApi();
  }, [pagina]);

  return (
    <div className="App">
      <header className="App-header">
        <h1 className="title">Rick & Morty</h1>
        {characters ? (
          <>
            <Characters
              characters={characters}
              setCharacter={setCharacter}
              setCharacters={setCharacters}
              pagina={pagina}
              setPagina={setPagina}
            />

            <Busqueda
              character={character}
              setNombre={setNombre}
              buscApi={buscApi}
            />
          </>
        ) : (
          <>
            <img src={imagenRickMorty} alt="Rick&Morty" className="img-home" />
            <button onClick={regApi} className="btn-search">
              Cargar Personajes
            </button>
          </>
        )}
      </header>
    </div>
  );
};

export default App;

