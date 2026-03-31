import "./App.css";
import { Testimonio } from "./componentes/Testimonio";

function App() {
  return (
    <div className="App">
      <div className="contenedor-principal" />
      <h1>Esto es lo que dicen nuestros alumnos sobre INDIO SOLARI</h1>
      <Testimonio
        nombre="Indio Solari"
        pais="Argentina"
        imagen="1.webp"
        cargo="Cantante de Patricio Rey y sus Redonditos de Ricota"
        empresa="Patricio Rey y sus Redonditos de Ricota"
        testimonio="El mejor curso que he tomado, me ayudó a mejorar mis habilidades de comunicación y a conectar mejor con mi audiencia."
      />
      <Testimonio
        nombre="Charly García"
        pais="Argentina"
        imagen="2.jpg"
        cargo="Músico y compositor"
        empresa="Charly García"
        testimonio="freeCodeCamp me proporcionó las herramientas necesarias para construir mi portfolio y conseguir mi primer trabajo en desarrollo web."
      />
      <Testimonio
        nombre="Luis Alberto Spinetta"
        pais="Argentina"
        imagen="3.jpg"
        cargo="Músico y poeta"
        empresa="Luis Alberto Spinetta"
        testimonio="Recomiendo freeCodeCamp a cualquier persona que quiera aprender a programar, es una plataforma increíble con una comunidad de apoyo."
      />
    </div>
  );
}

export default App;
