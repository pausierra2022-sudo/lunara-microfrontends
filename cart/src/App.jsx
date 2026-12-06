
import { useEffect, useState } from 'react';
import './App.css';

const CONTAINER_ORIGIN =
  import.meta.env.VITE_CONTAINER_ORIGIN || 'http://localhost:5173';

function money(value) {
  return Number(value || 0).toLocaleString('es-CO', {
    style: 'currency',
    currency: 'COP',
    maximumFractionDigits: 0
  });
}

export default function App() {
  const [cart, setCart] = useState({
    items: [],
    totals: { units: 0, amount: 0 }
  });

  const [connected, setConnected] = useState(false);

  useEffect(() => {
    function handleMessage(event) {
      if (event.origin !== CONTAINER_ORIGIN) return;
      if (event.source !== window.parent) return;

      if (event.data?.type === 'CART_STATE') {
        setCart({
          items: Array.isArray(event.data.items)
            ? event.data.items
            : [],
          totals: event.data.totals || { units: 0, amount: 0 }
        });
        setConnected(true);
      }
    }

    window.addEventListener('message', handleMessage);

    window.parent.postMessage(
      { type: 'CART_READY' },
      CONTAINER_ORIGIN
    );

    return () => window.removeEventListener('message', handleMessage);
  }, []);

  function sendAction(type, payload) {
    window.parent.postMessage(
      { type, payload },
      CONTAINER_ORIGIN
    );
  }

  return (
    <main className="cart-page">
      <header className="cart-heading">
        <p className="eyebrow">TU SELECCIÓN</p>
        <h1>Mi carrito</h1>
        <p>Revisa los productos que has seleccionado.</p>
      </header>

      {!connected ? (
        <section className="cart-message">
          <p>Conectando con Lunara...</p>
        </section>
      ) : cart.items.length === 0 ? (
        <section className="empty-cart">
          <div className="empty-icon">♡</div>
          <h2>Tu carrito está vacío</h2>
          <p>Explora el catálogo y agrega tus productos favoritos.</p>
          <button
            className="primary-button"
            onClick={() =>
              window.parent.postMessage(
                { type: 'GO_TO_CATALOG' },
                CONTAINER_ORIGIN
              )
            }
          >
            Ir al catálogo
          </button>
        </section>
      ) : (
        <>
          <section className="cart-list">
            {cart.items.map((item) => (
              <article className="cart-item" key={item.id}>
                <img
                  src={item.imagen}
                  alt={item.nombre}
                  onError={(event) => {
                    event.currentTarget.src =
                      'https://placehold.co/180x220/f0e9e6/6b5960?text=Lunara';
                  }}
                />

                <div className="cart-item-info">
                  <p className="eyebrow">PRODUCTO</p>
                  <h3>{item.nombre}</h3>
                  <p>Talla: {item.talla || 'No especificada'}</p>
                  <p>{money(item.precio)} unidad</p>

                  <div className="quantity-control">
                    <button
                      aria-label="Disminuir cantidad"
                      disabled={item.cantidad <= 1}
                      onClick={() =>
                        sendAction('UPDATE_QUANTITY', {
                          id: item.id,
                          cantidad: item.cantidad - 1
                        })
                      }
                    >
                      −
                    </button>

                    <span>{item.cantidad}</span>

                    <button
                      aria-label="Aumentar cantidad"
                      onClick={() =>
                        sendAction('UPDATE_QUANTITY', {
                          id: item.id,
                          cantidad: item.cantidad + 1
                        })
                      }
                    >
                      +
                    </button>
                  </div>
                </div>

                <div className="cart-item-end">
                  <strong>
                    {money(Number(item.precio) * Number(item.cantidad))}
                  </strong>

                  <button
                    className="remove-button"
                    onClick={() =>
                      sendAction('REMOVE_FROM_CART', item.id)
                    }
                  >
                    Eliminar
                  </button>
                </div>
              </article>
            ))}
          </section>

          <aside className="cart-summary">
            <div className="summary-total">
              <span>{cart.totals.units} unidades</span>
              <strong>Total: {money(cart.totals.amount)}</strong>
            </div>

            <p>
              Este prototipo permite consultar la selección.
              No procesa pagos ni registra compras.
            </p>

            <div className="cart-actions">
              <button
                className="continue-button"
                onClick={() =>
                  window.parent.postMessage(
                    { type: 'GO_TO_CATALOG' },
                    CONTAINER_ORIGIN
                  )
                }
              >
                Seguir comprando
              </button>

              <button
                className="checkout-button"
                type="button"
                disabled
                title="La pasarela de pago no está implementada"
              >
                Finalizar compra
              </button>

              <button
                className="clear-button"
                type="button"
                onClick={() => sendAction('CLEAR_CART')}
              >
                Vaciar carrito
              </button>
            </div>
          </aside>
        </>
      )}
    </main>
  );
}
