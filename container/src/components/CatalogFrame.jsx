import { useEffect, useRef } from 'react';
import { useCart } from '../context/CartContext.jsx';

// En desarrollo, el microfrontend se ejecuta en Vite:5174.
// En producción, definir VITE_CATALOG_URL con la URL independiente de Hosting.
const CATALOG_URL = import.meta.env.VITE_CATALOG_URL || 'http://localhost:5174';
const CATALOG_ORIGIN = new URL(CATALOG_URL).origin;

export default function CatalogFrame() {
  const frameRef = useRef(null);
  const { dispatch } = useCart();

  useEffect(() => {
    function handleMessage(event) {
      // Solo aceptar mensajes del origen esperado y del iframe registrado.
      if (event.origin !== CATALOG_ORIGIN) return;
      if (event.source !== frameRef.current?.contentWindow) return;
      if (event.data?.type !== 'ADD_TO_CART') return;

      const product = event.data.product;
      if (!product || product.id == null || !product.nombre) return;

      dispatch({
        type: 'ADD_TO_CART',
        payload: {
          id: product.id,
          nombre: product.nombre,
          descripcion: product.descripcion || '',
          precio: Number(product.precio || 0),
          imagen: product.imagen || '',
          talla: product.talla || 'Única'
        }
      });
    }

    window.addEventListener('message', handleMessage);
    return () => window.removeEventListener('message', handleMessage);
  }, [dispatch]);

  return (
    <main className="catalog-frame-shell">
      <iframe
        ref={frameRef}
        title="Catálogo de productos Lunara"
        src={CATALOG_URL}
        className="catalog-microfrontend-frame"
        allow="clipboard-read; clipboard-write"
      />
    </main>
  );
}
