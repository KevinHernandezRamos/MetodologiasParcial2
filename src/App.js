import { useState } from 'react';
import profile from './profile.jpeg';
import './App.css';
import Documentacion from './Documentacion';
import Documentacion2 from './Documentacion2';

function App() {
  const [pagina, setPagina] = useState("inicio");

  // Si está en Documentación 1
  if (pagina === "doc1") {
    return <Documentacion volver={() => setPagina("inicio")} />;
  }

  // Si está en Documentación 2
  if (pagina === "doc2") {
    return <Documentacion2 volver={() => setPagina("inicio")} />;
  }

  // Página principal
  return (
    <div className="App">
      <div className="container">
        <img src={profile} alt="perfil" className="profile-img" />

        <h1>ANALISIS Y DISEÑO DE SOFTWARE</h1>

        <h2>Alumno(a): Kevin Hernandez Ramos</h2>

        {/* LINKEDIN */}
        <a
          href="https://www.linkedin.com/in/kevin-jovany-hernandez-ramos-325b283a4/"
          target="_blank"
          rel="noreferrer noopener"
          className="link"
        >
          LINKEDIN DE MI PERFIL
        </a>

        {/* DOCUMENTACION PARCIAL 1 */}
        <a
          href="#"
          onClick={(e) => {
            e.preventDefault();
            setPagina("doc1");
          }}
          className="link"
        >
          DOCUMENTACIÓN PARCIAL 1
        </a>

        {/* DOCUMENTACION PARCIAL 2 */}
        <a
          href="#"
          onClick={(e) => {
            e.preventDefault();
            setPagina("doc2");
          }}
          className="link"
        >
          DOCUMENTACIÓN PARCIAL 2
        </a>
      </div>
    </div>
  );
}

export default App;