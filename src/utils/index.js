import bcrypt from 'bcrypt';
import jwt from 'jsonwebtoken';

// Hashear contraseña (para el registro)
export const createHash = (password) => bcrypt.hashSync(password, bcrypt.genSaltSync(10));

// Validar contraseña (para el login)
export const isValidPassword = (user, password) => bcrypt.compareSync(password, user.password);

// Generar Token JWT (guardamos el usuario dentro del token)
export const generateToken = (user) => {
    return jwt.sign({ user }, process.env.JWT_SECRET, { expiresIn: '24h' });
};