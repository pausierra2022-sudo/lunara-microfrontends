# Lunara - prototipo inicial de microfrontends

## Arquitectura
- `container/`: aplicación React existente. Conserva navegación, carrito, Context, reducer y persistencia local.
- `catalog/`: aplicación React independiente. Consulta productos con el endpoint GET existente y envía la selección al contenedor mediante `postMessage`.
- Backend Lunara Serverless, Cloud Functions y Firestore: sin modificaciones.

## Desarrollo local
Requisitos: Node.js y npm.

### Terminal 1: aplicación contenedora
```bash
cd container
npm install
npm run dev
```
Abre http://localhost:5173

### Terminal 2: microfrontend Catálogo
```bash
cd catalog
npm install
npm run dev
```
El catálogo se sirve en http://localhost:5174 y se carga dentro del iframe de la aplicación contenedora.

Si se usan otros puertos u orígenes, actualizar:
- `container/.env` con `VITE_CATALOG_URL`
- `catalog/.env` con `VITE_CONTAINER_ORIGIN`

Los archivos `.env.example` muestran los valores locales por defecto.

## Validación
1. Abrir http://localhost:5173.
2. Entrar en Catálogo.
3. Verificar que se cargan los productos desde la API REST existente.
4. Agregar un producto.
5. Volver a la sección Carrito y verificar que aparece el producto y que aumenta el contador.
6. Recargar la aplicación y comprobar la persistencia del carrito.

## Consideraciones
- La aplicación Catálogo no importa ni utiliza `CartContext`.
- `postMessage` valida el origen esperado en ambos sentidos; el contenedor también comprueba que el mensaje provenga de su iframe.
- El carrito sigue persistiendo en `localStorage` del origen del contenedor.
- No se implementan operaciones POST, PUT, PATCH o DELETE sobre productos. La consulta es GET.
- No desplegar todavía en Firebase: primero se debe crear/configurar un sitio Hosting independiente para el Catálogo y establecer las URLs de producción en las variables de entorno.
- El backend y la base de datos existentes no se modifican.
