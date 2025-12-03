import logo from './logo.svg';
import './App.css';
//import MiSegundoComponente from './MiSegundoComponente';
//import { ListaTareas } from './ListaTareas';
//import ExplicacionProps from './ExplicacionProps';
import Perfil from './Perfil';
import EventosComponente from './EventosComponente';
import PanelInteractivo from './PanelInteractivo';

function App() {
  let ficha_medica={
   altura:"1.69cm",
   grupo:"o+",
   estado:"sano"
  }
  return (
    <div className="App">
      <header className="App-header">
        <img src={logo} className="App-logo" alt="logo" />
        <p>
           Tabatha Alexandra
        </p>
        <hr/>
        <PanelInteractivo/>
        <EventosComponente/>
        <Perfil
        nombre="alexa valenzuela"
        usuario="alexav"
        bio="desarrolladora apasionada por la 
        accesibilidad y el diseño"
        avatarUrl='https://upload.wikimedia.org/wikipedia/commons/thumb/8/88/Bill_Gates_at_the_European_Commission_-_2025_-_P067383-987995_%28cropped%29.jpg/500px-Bill_Gates_at_the_European_Commission_-_2025_-_P067383-987995_%28cropped%29.jpg'
        esVerificado={true}/>
        <Perfil
         nombre='isis shaddai'
         usuario='velez'
         bio='me gustan los animales,tengo tres gatos que los quiero mucho'
         avatarUrl='https://randomuser.me/api/portraits/women/44.jpg'
         esVerificado={false}/>
        
      </header>
    </div>

  );
}


export default App;
