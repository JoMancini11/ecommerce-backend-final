import nodemailer from 'nodemailer';
import dotenv from 'dotenv';

dotenv.config();

const transport = nodemailer.createTransport({
    service: 'gmail',
    port: 587,
    auth: {
        user: process.env.EMAIL_USER, // Tu correo de Gmail
        pass: process.env.EMAIL_PASS  // La contraseña de aplicación que generaste
    }
});

export const sendRecoveryMail = async (email, token) => {
    const link = `http://localhost:8080/api/sessions/reset-password?token=${token}`;

    await transport.sendMail({
        from: 'Ecommerce Coder <tu_email@gmail.com>',
        to: email,
        subject: 'Restablecer Contraseña',
        html: `
            <div>
                <h1>Restablece tu contraseña</h1>
                <p>Haz clic en el siguiente enlace para restablecer tu contraseña:</p>
                <a href="${link}">Restablecer Contraseña</a>
                <p>Este enlace expirará en 1 hora.</p>
            </div>
        `
    });
};