import pupu from './imagenes/image.png'
import './App.css';
import Boton from './componentes/boton';
import Contador from './componentes/contador';
import { useState } from 'react';


function App() {

  const [numClics, setNumClics] = useState(0);

  const manejarClic = () => {
    setNumClics(numClics + 1);
  }

  const reiniciarContador = () => {
    setNumClics(0);
  }

  return (
    <div className="App">
     <div className='freecodecamp-logo-contenedor'>
      <img className='freecodecamp-logo'
      src={pupu}
      alt='Logo de freeCodeCamp'/>
     </div>
      <div className='contenedor-principal'>
        <Contador 
        numClics={numClics} />
        <Boton 
          texto="Clic"
          esBotonDeClic={true}
          manejarClic={manejarClic}/>
        <Boton 
          texto="Reiniciar"
          esBotonDeClic={false}
          manejarClic={reiniciarContador}/>
      </div>
      <div className='contenedor-calculadora'>
        
      </div>
    </div>
  );
}

export default App;
