
import { useState } from 'react';

const CONTAINER_ORIGIN =
  import.meta.env.VITE_CONTAINER_ORIGIN || 'http://localhost:5173';

// Construye la dirección de las imágenes desde el contenedor.
const getImageUrl = (imagePath) => {
  if (!imagePath) return '';

  return new URL(
    imagePath.replace(/^\/+/, ''),
    `${CONTAINER_ORIGIN}/`
  ).href;
};

const money = (value) =>
  Number(value || 0).toLocaleString('es-CO', {
    style: 'currency',
    currency: 'COP',
    maximumFractionDigits: 0
  });

export default function ProductCard({ product }) {
  const [showConfirmation, setShowConfirmation] = useState(false);

  const imageUrl = getImageUrl(product.imagen);

  const add = () => {
    // El Catálogo envía el producto al contenedor mediante postMessage.
    window.parent.postMessage({
      type: 'ADD_TO_CART',
      product: {
        id: product.id,
        nombre: product.nombre,
        descripcion: product.descripcion,
        precio: Number(product.precio),
        imagen: imageUrl,
        talla: product.talla
      }
    }, CONTAINER_ORIGIN);

    setShowConfirmation(true);
  };

  return (
    <>
      <article className="product-card">
        <div className="product-image-wrap">
          <img
            src={imageUrl}
            alt={product.nombre}
            loading="lazy"
            onError={(e) => {
              e.currentTarget.src =
                'https://placehold.co/600x760/f0e9e6/6b5960?text=Lunara';
            }}
          />
        </div>

        <div className="product-info">
          <p className="eyebrow">
            {product.categoria || 'Colección Lunara'}
          </p>

          <h3>{product.nombre}</h3>

          <p className="product-description">
            {product.descripcion}
          </p>

          <div className="product-meta">
            <span>Talla: {product.talla || 'Única'}</span>
            <span>Stock: {product.stock ?? 'Consultar'}</span>
          </div>

          <strong className="price">
            {money(product.precio)}
          </strong>

          <button className="primary-button" onClick={add}>
            Agregar al carrito
          </button>
        </div>
      </article>

      {showConfirmation && (
        <div
          className="confirmation-overlay"
          onClick={() => setShowConfirmation(false)}
        >
          <div
            className="confirmation-modal"
            role="dialog"
            aria-modal="true"
            aria-labelledby="confirmation-title"
            onClick={(e) => e.stopPropagation()}
          >
            <div className="confirmation-icon">
              <span>✓</span>
            </div>

            <h2 id="confirmation-title">
              ¡Producto enviado al carrito!
            </h2>

            <p>
              <strong>{product.nombre}</strong>
              <br />
              La aplicación contenedora recibió el producto.
            </p>

            <button
              className="confirmation-button"
              onClick={() => setShowConfirmation(false)}
            >
              Continuar comprando
            </button>
          </div>
        </div>
      )}
    </>
  );
}
