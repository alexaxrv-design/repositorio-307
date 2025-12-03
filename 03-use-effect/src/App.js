import logo from './logo.svg';
import './App.css';
import PruebasComponent from './components/PruebasComponent';
import CalculoImc from './components/CalculoImc';
import LitrosPrecio from './components/LitrosPrecio';

function App() {
  return (
    <div className="App">
      <header className="App-header">
        
        <img src={logo} className="App-logo" alt="logo" />
        
        <div>
          {/* Aquí SOLO colocamos el componente completo */}
          <LitrosPrecio />

          {/* Tus componentes extras */}
          <CalculoImc />
          <PruebasComponent />
        </div>

      </header>
    </div>
  );
}

export default App;