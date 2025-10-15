import React from "react";

const Characters = ({ characters, setCharacter, setCharacters, pagina, setPagina }) => {
  //Método para resetear los personajes

  const resetCharacters = () => {
    setCharacters(null);
    setCharacter([])
  };

  const paginaMas = () => {
    setPagina(pagina + 1);
  }

  const paginaMenos = () => {
    if (pagina >> 1){
      setPagina(pagina - 1);
    }
  }

  return (
    <div className="characters">
      <h1>Personajes</h1>
      <span className="back-home" onClick={resetCharacters}>
        Regresar al Inicio
      </span>
      <div className="paginas">
        <button className="btn-search" onClick={paginaMenos}>Anterior</button>
        <h2>Pagina {pagina}</h2>
        <button className="btn-search" onClick={paginaMas}>Siguiente</button>
      </div>
      <div className="container-characters">
        {characters.map((character, index) => (
          <div className="character-container" key={index}>
            <div>
              <img src={character.image} alt={character.name} />
            </div>
            <div>
              <h3>{character.name}</h3>
              <h6>
                {character.status == "Alive" ? (
                  <>
                    <span className="alive">Alive</span>
                  </>
                ) : (
                  <>
                    <span className="dead">Dead</span>
                  </>
                )}
              </h6>
              <p>
                <span className="text-gray">Episodios: </span>
                <span>{character.episode.length}</span>
              </p>
              <p>
                <span className="text-gray">Especie: </span>
                <span>{character.species}</span>
              </p>
            </div>
          </div>
        ))}
      </div>
    </div>
  );
};

export default Characters;
