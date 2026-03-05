import React, { useState } from "react";
import "./Documentacion2.css";

function Documentacion2({ volver }) {
  const [modalAbierto, setModalAbierto] = useState(false);
  const [imagenActual, setImagenActual] = useState(null);
  const [tituloActual, setTituloActual] = useState("");

  const titulosMetodologias = {
    "1_cascada.png": "Vista de Cascada",
    "2_modelo_v.png": "Vista de Modelo V",
    "3_agiles.png": "Vista de Metodologías Ágiles",
    "4_scrum.png": "Vista de Scrum",
    "5_kanvan.png": "Vista de Kanban",
    "6_xp.png": "Vista de XP (Extreme Programming)",
    "7_hibridas_modernas.png": "Vista de Metodologías Híbridas"
  };

  const abrirModal = (nombreImagen) => {
    setImagenActual(nombreImagen);
    setTituloActual(titulosMetodologias[nombreImagen] || "Metodología");
    setModalAbierto(true);
  };

  const cerrarModal = () => {
    setModalAbierto(false);
    setImagenActual(null);
    setTituloActual("");
  };

  return (
    <div className="doc2-wrapper">
      <div className="doc2-container">

        <h1 className="titulo-principal">
          METODOLOGÍAS DE DESARROLLO DE SW
        </h1>

        <h2 className="subtitulo">
          ¿Qué es una metodología de desarrollo de software?
        </h2>

        <p className="descripcion">
          Las metodologías de desarrollo de software son un conjunto de técnicas y
          métodos organizativos que se aplican para diseñar soluciones de software
          informático. El objetivo de las distintas metodologías es el de intentar
          organizar los equipos de trabajo para que estos desarrollen las funciones
          de un programa de la mejor manera posible.
        </p>

        <h1 className="titulo-seccion">
          TIPOS DE METODOLOGÍAS
        </h1>

        <hr />

        {/* PRIMERA FILA (4) */}
        <div className="botones-grid">
          <button 
            className="btn azul" 
            onClick={() => abrirModal("1_cascada.png")}
          >
            CASCADA
          </button>
          <button 
            className="btn gris" 
            onClick={() => abrirModal("2_modelo_v.png")}
          >
            MODELO V
          </button>
          <button 
            className="btn verde" 
            onClick={() => abrirModal("3_agiles.png")}
          >
            ÁGILES
          </button>
          <button 
            className="btn rojo" 
            onClick={() => abrirModal("4_scrum.png")}
          >
            SCRUM
          </button>
        </div>

        {/* SEGUNDA FILA (3) */}
        <div className="botones-grid">
          <button 
            className="btn amarillo" 
            onClick={() => abrirModal("5_kanvan.png")}
          >
            KANBAN
          </button>
          <button 
            className="btn cyan" 
            onClick={() => abrirModal("6_xp.png")}
          >
            XP
          </button>
          <button 
            className="btn oscuro" 
            onClick={() => abrirModal("7_hibridas_modernas.png")}
          >
            HÍBRIDAS
          </button>
        </div>

        <hr />

        {/* MODAL */}
        {modalAbierto && (
          <div className="modal-overlay" onClick={cerrarModal}>
            <div className="modal-content" onClick={(e) => e.stopPropagation()}>
              <div className="modal-header">
                <h3 className="modal-titulo">{tituloActual}</h3>
                <button className="modal-cerrar" onClick={cerrarModal}>
                  ×
                </button>
              </div>
              <div className="modal-body">
                <img 
                  src={imagenActual} 
                  alt={tituloActual} 
                  className="modal-imagen"
                />
              </div>
            </div>
          </div>
        )}

        <h2 className="titulo-tablero">LINK A TABLERO DE TRABAJO</h2>

        <a
          href="https://ingreyeslara.atlassian.net/jira/software/projects/LMX/boards/209?atlOrigin=eyJpIjoiNjJiMmYyZGJjZDM0NDJiNDkzYjhiMTY4YWVjMThmMzciLCJwIjoiaiJ9"
          target="_blank"
          rel="noreferrer"
          className="btn-outline"
        >
          ---- JIRA ----
        </a>

        <hr />

        <button
          onClick={volver}
          className="btn-outline"
        >
          ---- REGRESAR MENÚ PRINCIPAL ----
        </button>

        <h2 className="frase">
          Escribe la frase que colocaste en el tablero de metodología ágil:
        </h2>

        <h2 className="ejemplo">
          EJEMPLO: " NOTHING IS IMPOSSIBLE"
        </h2>

        <h2 className="alumno">
          Alumno: Kevin Hernández Ramos
        </h2>

        <hr />

      </div>
    </div>
  );
}

export default Documentacion2;