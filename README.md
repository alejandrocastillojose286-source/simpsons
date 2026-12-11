# Springfield Hub

Sitio interactivo servido por Node.js y Express con dos pantallas:

- `/`: archivo de Springfield, salón 742, personajes y terminal Frink-OS.
- `/sector-7g`: panel interactivo de la planta nuclear.
- `/api/status`: estado y metadatos de la aplicación.

## Requisitos

Node.js 20 o superior y npm.

## Desarrollo

```sh
npm install
npm start
```

Abre `http://localhost:3000`. Para ejecutar las pruebas: `npm test`.

Las interacciones de las pantallas se ejecutan en el navegador; el servidor Express entrega las vistas, recursos estáticos y metadatos de estado. No requiere base de datos ni credenciales.

## Imágenes

Las imágenes de referencia enlazadas en los HTML originales requieren autenticación de Google. Se sustituyeron por fotos de Unsplash guardadas localmente en `public/img/` para que el sitio no dependa de esos enlaces privados. Son fotos de ambiente (no imágenes oficiales de la serie); sus fuentes directas son [rosquillas](https://images.unsplash.com/photo-1551024601-bec78aea704b), [sala de estar](https://images.unsplash.com/photo-1600210492486-724fe5c67fb0) y [ciudad](https://images.unsplash.com/photo-1519501025264-65ba15a82390).

![Rosquillas](public/img/donut.jpg)

![Sala de estar](public/img/living-room.jpg)

![Ciudad](public/img/springfield.jpg)
