const path = require('node:path');
require('dotenv').config();
const express = require('express');
const mainRoutes = require('./routes/main.routes');
const sector7gRoutes = require('./modules/sector-7g/sector-7g.routes');
const { notFoundMiddleware, errorMiddleware } = require('./middlewares/error.middleware');

const app = express();

app.disable('x-powered-by');
app.use(express.json());
app.use(express.static(path.join(__dirname, 'public')));
app.use(mainRoutes);
app.use('/sector-7g', sector7gRoutes);
app.use(notFoundMiddleware);
app.use(errorMiddleware);

if (require.main === module) {
  const port = Number(process.env.PORT) || 3000;
  app.listen(port, () => {
    console.log(`Springfield Hub disponible en http://localhost:${port}`);
  });
}

module.exports = app;
