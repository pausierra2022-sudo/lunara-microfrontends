
import { useEffect, useRef, useState } from 'react';
import { useCart } from '../context/CartContext.jsx';

const CART_URL =
  import.meta.env.VITE_CART_URL || 'http://localhost:5175';

const CART_ORIGIN = new URL(CART_URL).origin;

export default function CartFrame() {
  const frameRef = useRef(null);
  const { state, dispatch, totals } = useCart();
  const [cartReady, setCartReady] = useState(false);

  useEffect(() => {
    function handleMessage(event) {
      if (event.origin !== CART_ORIGIN) return;
      if (event.source !== frameRef.current?.contentWindow) return;

      if (event.data?.type === 'CART_READY') {
        setCartReady(true);
        return;
      }

      if (event.data?.type === 'UPDATE_QUANTITY') {
        dispatch({
          type: 'UPDATE_QUANTITY',
          payload: event.data.payload
        });
      }

      if (event.data?.type === 'REMOVE_FROM_CART') {
        dispatch({
          type: 'REMOVE_FROM_CART',
          payload: event.data.payload
        });
      }

      if (event.data?.type === 'CLEAR_CART') {
        dispatch({ type: 'CLEAR_CART' });
      }

      if (event.data?.type === 'GO_TO_CATALOG') {
        window.location.href = '/catalogo';
      }
    }

    window.addEventListener('message', handleMessage);

    return () => window.removeEventListener('message', handleMessage);
  }, [dispatch]);

  useEffect(() => {
    if (!cartReady) return;

    frameRef.current?.contentWindow?.postMessage(
      {
        type: 'CART_STATE',
        items: state.items,
        totals
      },
      CART_ORIGIN
    );
  }, [cartReady, state.items, totals]);

  return (
    <main className="cart-frame-shell">
      <iframe
        ref={frameRef}
        title="Carrito de compras Lunara"
        src={CART_URL}
        className="cart-microfrontend-frame"
      />
    </main>
  );
}
