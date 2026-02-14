import { Router } from 'express';
import { authorization } from '../middlewares/auth.middleware.js';
import { ticketModel } from '../dao/models/ticket.model.js';
import passport from 'passport';
import { v4 as uuidv4 } from 'uuid'; // Instala con: npm install uuid

const router = Router();

// FINALIZAR COMPRA
router.post('/:cid/purchase', 
    passport.authenticate('jwt', { session: false }), 
    authorization('user'), // Solo el USER puede comprar
    async (req, res) => {
        try {
            const purchaserEmail = req.user.email; // Email del DTO
            
            // Aquí iría la lógica de validar stock en la DB
            // Por ahora, generamos el ticket de éxito:
            const newTicket = await ticketModel.create({
                code: uuidv4(),
                amount: 2500, // Monto de prueba
                purchaser: purchaserEmail
            });

            res.send({ status: "success", payload: newTicket });
        } catch (error) {
            res.status(500).send({ status: "error", error: error.message });
        }
    }
);

export default router;