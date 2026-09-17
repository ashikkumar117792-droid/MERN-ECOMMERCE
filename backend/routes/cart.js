import express from 'express';
import { addToCart, removeItem, updateQuantity, getCart } from '../controllers/cartController.js';

const router = express.Router();

// Add item from Cart
router.post('/add', addToCart);

// remove item from cart
router.post('/remove', removeItem);

// update item from cart
router.post('/update', updateQuantity);

// get user's cart
router.get('/:userId', getCart);

export default router;