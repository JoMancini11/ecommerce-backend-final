import express from 'express';
import mongoose from 'mongoose';
import cookieParser from 'cookie-parser';
import passport from 'passport';
import initializePassport from './config/passport.config.js';
import dotenv from 'dotenv';

// Importación de Rutas
import sessionsRouter from './routes/sessions.router.js';
import productsRouter from './routes/products.router.js';
import cartsRouter from './routes/carts.router.js';
import { generateMockProducts } from './utils/mocking.js'; // <--- Importamos el generador

dotenv.config();

const app = express();
const PORT = process.env.PORT || 8080;

// Conexión a MongoDB
mongoose.connect(process.env.MONGO_URL)
    .then(() => console.log("✅ Conectado a la Base de Datos (MongoDB)"))
    .catch(error => console.error("❌ Error conectando a la DB:", error));

// Middlewares base
app.use(express.json());
app.use(express.urlencoded({ extended: true }));
app.use(cookieParser());

// Configuración de Passport
initializePassport();
app.use(passport.initialize());

// --- RUTAS ---

// 1. Sesiones (Login, Register, Current, Password Recovery)
app.use('/api/sessions', sessionsRouter);

// 2. Productos y Carritos (Con autorización por roles)
app.use('/api/products', productsRouter);
app.use('/api/carts', cartsRouter);

// 3. MOCKING PRODUCTS (Consigna 2 - Arquitectura Avanzada)
// Esta ruta genera 100 productos de prueba al instante
app.get('/mockingproducts', (req, res) => {
    const products = generateMockProducts();
    res.send({ status: "success", payload: products });
});

app.listen(PORT, () => {
    console.log(`🚀 Servidor corriendo en el puerto ${PORT}`);
});