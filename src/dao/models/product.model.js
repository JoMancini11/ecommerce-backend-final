import mongoose from 'mongoose';

const productSchema = new mongoose.Schema({
    title: String,
    description: String,
    price: Number,
    stock: Number,
    category: String,
    owner: { type: String, default: 'admin' } // Esto es para la entrega final
});

export const productModel = mongoose.model('products', productSchema);