import { Router } from 'express';
import { productModel } from '../dao/models/product.model.js';
import { authorization } from '../middlewares/auth.middleware.js';
import passport from 'passport';

const router = Router();

// Solo el ADMIN puede crear productos
router.post('/', 
    passport.authenticate('jwt', { session: false }), 
    authorization('admin'), 
    async (req, res) => {
        try {
            const result = await productModel.create(req.body);
            res.send({ status: "success", payload: result });
        } catch (error) {
            res.status(500).send({ status: "error", error: error.message });
        }
    }
);

// Cualquiera puede ver productos
router.get('/', async (req, res) => {
    try {
        const products = await productModel.find();
        res.send({ status: "success", payload: products });
    } catch (error) {
        res.status(500).send({ status: "error", error: error.message });
    }
});

export default router;