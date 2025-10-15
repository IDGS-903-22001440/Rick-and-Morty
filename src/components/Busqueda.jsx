import React from 'react'

const Busqueda = ({character, setNombre, buscApi}) => {

    const buscar = () => {
        buscApi();
    }

  return (
    <div className='characters'>
      <h1>Busqueda</h1>
      <div className='busqueda'>
        <h2>Nombre: </h2>
        <input type="text" placeholder='Ingrese el nombre para buscar al personaje' onChange={(e) => setNombre(e.target.value)}/>
        <button onClick={buscar} className='btn-search'>Buscar</button>
      </div>
      <div className="container-characters">
        {character.map((ch, index) => (
          <div className="character-container" key={index}>
            <div>
              <img src={ch.image} alt={ch.name} />
            </div>
            <div>
              <h3>{ch.name}</h3>
              <h6>
                {ch.status == "Alive" ? (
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
                <span>{ch.episode.length}</span>
              </p>
              <p>
                <span className="text-gray">Especie: </span>
                <span>{ch.species}</span>
              </p>
            </div>
          </div>
        ))}
      </div>
    </div>
  )
}

export default Busqueda
