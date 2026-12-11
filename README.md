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

## Vista previa

Capturas de las pantallas del sistema:

### Inicio — Springfield Hub

![Pantalla de inicio de Springfield Hub](screenshots/home.png)

### Panel interactivo — Sector 7G

![Panel de control del Sector 7G](screenshots/sector-7g.png)
