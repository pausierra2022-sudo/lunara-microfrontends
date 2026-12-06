
import { BrowserRouter, Routes, Route } from 'react-router-dom';

import Navbar from './components/Navbar.jsx';
import Home from './views/Home.jsx';
import CatalogFrame from './components/CatalogFrame.jsx';
import CartFrame from './components/CartFrame.jsx';

// Componente principal que organiza la estructura y navegación de la aplicación.
export default function App() {
  return (

    // Configura el sistema de navegación mediante React Router.
    <BrowserRouter
      future={{
        // Activa la transición de navegación prevista para React Router v7.
        v7_startTransition: true,

        // Activa el comportamiento de rutas relativas previsto para React Router v7.
        v7_relativeSplatPath: true
      }}
    >

      {/* Presenta la barra de navegación en las diferentes vistas. */}
      <Navbar />

      {/* Define las rutas y el componente que se muestra en cada dirección. */}
      <Routes>

        {/* Ruta correspondiente a la página principal. */}
        <Route path="/" element={<Home />} />

        {/* Ruta correspondiente al catálogo de productos. */}
        <Route path="/catalogo" element={<CatalogFrame />} />

        {/* Ruta correspondiente al carrito de compras. */}
        <Route path="/carrito" element={<CartFrame />} />

        {/* Redirige las rutas no reconocidas hacia la página de inicio. */}
        <Route path="*" element={<Home />} />

      </Routes>

      {/* Pie de página compartido por las diferentes vistas. */}
      <footer className="site-footer">
        <strong>☾ LUNARA</strong>
        <span>Diseños que reflejan tu esencia</span>
        <small>Prototipo académico React + Flux</small>
      </footer>

    </BrowserRouter>
  );
}
