import Order from "../models/Order.js";
import Cart from "../models/Cart.js";
import Product from "../models/Product.js";

export const placeOrder = async (req,res)=> {
    try{
        const { userId, address } = req.body;

        // Get Cart
        const cart = await Cart.findOne({ userId }).populate('items.productId');
        if(!cart || cart.items.length === 0 ){
            return res.status(500).json({ message: "Cart is empty" });
        }


        // Prepare order items
        const orderItems = cart.items.map(item=>({
            productId: item.productId._id,
            quantity: item.quantity,
            price: item.productId.price
        }));

        // Calculate total amount
        const totalAmount = orderItems.reduce((total,item)=> total+(item.price * item.quantity),0);

        // Deduct stock from products
        for(let item of cart.items){
            await Product.findByIdAndUpdate(item.productId._id, {$inc: {stock: -item.quantity } });
        }

        console.log("userId:", userId);
        console.log("address:", address);
        console.log("orderItems:", orderItems);
        console.log("totalAmount:", totalAmount);

        console.log("Before Order.create");
        // Create Order
        const order = await Order.create({
            userId,
            items: orderItems,
            address,
            totalAmount,
            paymentMethod: 'COD',
        });
        console.log("After Order.create", order);

        // Clear Cart
        await Cart.findOneAndUpdate({ userId }, { items: [] } );

        res.status(201).json({ message: "Order placed Successfully",orderId: order._id });
    }catch(error){
        res.status(500).json({ message: "Internal server Error",error });
    }

}