import { Router } from 'express';
import { userService } from '../repositories/index.js'; 
import { createHash, isValidPassword, generateToken } from '../utils/index.js';
import { sendRecoveryMail } from '../utils/email.js'; // <--- IMPORT NUEVO
import jwt from 'jsonwebtoken'; // <--- IMPORT NUEVO
import passport from 'passport';

const router = Router();

// ---------------------------------------------------
// RUTAS DE AUTENTICACIÓN (Register, Login, Current)
// ---------------------------------------------------

// REGISTER
router.post('/register', async (req, res) => {
    const { first_name, last_name, email, age, password } = req.body;
    try {
        const exists = await userService.getUserByEmail(email);
        if(exists) return res.status(400).send({ status: "error", error: "El usuario ya existe" });

        const newUser = {
            first_name,
            last_name,
            email,
            age,
            password: createHash(password)
        };

        let result = await userService.createUser(newUser);
        res.send({ status: "success", payload: result });
    } catch (error) {
        res.status(500).send({ status: "error", error: error.message });
    }
});

// LOGIN
router.post('/login', async (req, res) => {
    const { email, password } = req.body;
    try {
        const user = await userService.getUserByEmail(email);
        if(!user) return res.status(400).send({ status: "error", error: "Usuario no encontrado" });

        if(!isValidPassword(user, password)) return res.status(403).send({ status: "error", error: "Contraseña incorrecta" });

        const token = generateToken(user);
        res.cookie('coderCookieToken', token, {
            maxAge: 60 * 60 * 1000,
            httpOnly: true
        }).send({ status: "success", message: "Logueado exitosamente" });

    } catch (error) {
        res.status(500).send({ status: "error", error: error.message });
    }
});

// CURRENT (DTO)
router.get('/current', passport.authenticate('jwt', { session: false }), async (req, res) => {
    const userDTO = await userService.getUserCurrent(req.user.email);
    res.send({ status: "success", payload: userDTO });
});


// ---------------------------------------------------
// RUTAS DE RECUPERACIÓN DE CONTRASEÑA (NUEVAS)
// ---------------------------------------------------

// 1. SOLICITAR EMAIL (Forgot Password)
router.post('/forgot-password', async (req, res) => {
    const { email } = req.body;
    try {
        const user = await userService.getUserByEmail(email);
        if(!user) return res.status(404).send({ status: "error", error: "Usuario no encontrado" });

        // Generamos un token temporal (1 hora)
        const token = jwt.sign({ email }, process.env.JWT_SECRET, { expiresIn: '1h' });

        // Enviamos el correo con el link
        await sendRecoveryMail(email, token);

        res.send({ status: "success", message: "Correo enviado para restablecer contraseña" });
    } catch (error) {
        res.status(500).send({ status: "error", error: error.message });
    }
});

// 2. RESTABLECER CONTRASEÑA (Reset Password)
router.post('/reset-password', async (req, res) => {
    const { token, newPassword } = req.body;
    
    try {
        // Verificar validez del token
        const decoded = jwt.verify(token, process.env.JWT_SECRET);
        const email = decoded.email;

        const user = await userService.getUserByEmail(email);
        if(!user) return res.status(404).send({ status: "error", error: "Usuario no existe" });

        // Validación: No puede ser la misma contraseña
        if(isValidPassword(user, newPassword)) {
            return res.status(400).send({ status: "error", error: "No puedes usar la misma contraseña anterior" });
        }

        // Actualizar contraseña
        user.password = createHash(newPassword);
        await user.save(); // Guardamos el cambio en Mongo

        res.send({ status: "success", message: "Contraseña actualizada correctamente" });

    } catch (error) {
        if(error.name === 'TokenExpiredError') {
            return res.status(400).send({ status: "error", error: "El enlace ha expirado o es inválido" });
        }
        res.status(500).send({ status: "error", error: error.message });
    }
});

export default router;