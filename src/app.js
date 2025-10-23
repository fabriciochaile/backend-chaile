import express from 'express';
import { Server } from 'socket.io';
import handlebars from 'express-handlebars';
import path from 'path';
import { fileURLToPath } from 'url';
import viewsRouter from './routes/views.router.js';
import BurgersManager from './data/BurgersManager.js';

const __filename = fileURLToPath(import.meta.url);
const __dirname = path.dirname(__filename);

const app = express();
const PORT = 8080;


app.use(express.json());
app.use(express.urlencoded({ extended: true }));
app.use(express.static(path.join(__dirname, 'public')));


app.engine('handlebars', handlebars.engine());
app.set('views', path.join(__dirname, 'views'));
app.set('view engine', 'handlebars');


app.use('/', viewsRouter);


const httpServer = app.listen(PORT, () => console.log(`Servidor en puerto ${PORT}`));


const io = new Server(httpServer);
const burgersManager = new BurgersManager();

io.on('connection', (socket) => {
  console.log('🧠 Cliente conectado');

  socket.emit('updateBurgers', burgersManager.getBurgers());

  socket.on('newBurger', (data) => {
    burgersManager.addBurger(data);
    io.emit('updateBurgers', burgersManager.getBurgers());
  });

  socket.on('deleteBurger', (id) => {
    burgersManager.deleteBurger(id);
    io.emit('updateBurgers', burgersManager.getBurgers());
  });
});
