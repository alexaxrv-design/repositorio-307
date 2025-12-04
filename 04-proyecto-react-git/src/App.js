import logo from './logo.svg';
import './App.css';
import ComponenteUno from './commponents/ComponenteUno';


function App() {
  return (
    <div className="App">
      <header className="App-header">
        
        <img src={logo} className="App-logo" alt="logo" />
        <ComponenteUno
        nombre="tabatha"
        apellido="ortega"/>
        <h1>Pruebas</h1>
        <div>
          
        </div>

      </header>
    </div>
  );
}

export default App;