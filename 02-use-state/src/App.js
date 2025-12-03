import logo from './logo.svg';
import './App.css';
import MiPrimerEstado from './components/MiPrimerEstado';
import Contador from './components/Contador';
import InputDinamico from './components/InputDinamico';
import ZonaInteractiva from './components/ZonaInteractiva';

function App() {
  return (
    <div className="App">
      <header className="App-header">
        <img src={logo} className="App-logo" alt="logo" />
        <div>
          
          <h1>estado en react</h1>
          <ZonaInteractiva/>
          <hr/>
          <MiPrimerEstado/>
          <Contador/>
          <hr/>
          <InputDinamico/>

        </div>
      </header>
    </div>
  );
}

export default App;
