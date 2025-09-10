import { validationResult } from 'express-validator';
import Order from '../models/Order.js';
import Product from '../models/Product.js';

// Get all orders for a user
export const getOrders = async (req, res) => {
  try {
    const orders = await Order.find({ userId: req.user._id })
      .populate('products.productId')
      .sort({ createdAt: -1 });
    res.json(orders);
  } catch (error) {
    console.error('Get orders error:', error);
    res.status(500).json({ message: 'Server error' });
  }
};

// Get single order
export const getOrder = async (req, res) => {
  try {
    const order = await Order.findOne({
      _id: req.params.id,
      userId: req.user._id
    }).populate('products.productId');

    if (!order) {
      return res.status(404).json({ message: 'Order not found' });
    }

    res.json(order);
  } catch (error) {
    console.error('Get order error:', error);
    res.status(500).json({ message: 'Server error' });
  }
};

// Create order
export const createOrder = async (req, res) => {
  try {
    const errors = validationResult(req);
    if (!errors.isEmpty()) {
      return res.status(400).json({ errors: errors.array() });
    }

    const { products, customerName, customerEmail, customerPhone } = req.body;

    // Validate products and calculate total
    let totalPrice = 0;
    const orderProducts = [];

    for (const item of products) {
      const product = await Product.findOne({
        _id: item.productId,
        userId: req.user._id
      });

      if (!product) {
        return res.status(400).json({ message: `Product ${item.productId} not found` });
      }

      const itemTotal = product.price * item.quantity;
      totalPrice += itemTotal;

      orderProducts.push({
        productId: product._id,
        quantity: item.quantity,
        price: product.price
      });
    }

    const order = new Order({
      userId: req.user._id,
      products: orderProducts,
      totalPrice,
      customerName,
      customerEmail,
      customerPhone
    });

    await order.save();

    // Populate product details for response
    await order.populate('products.productId');

    res.status(201).json(order);
  } catch (error) {
    console.error('Create order error:', error);
    res.status(500).json({ message: 'Server error' });
  }
};

// Update order status
export const updateOrderStatus = async (req, res) => {
  try {
    const { status } = req.body;

    const order = await Order.findOneAndUpdate(
      {
        _id: req.params.id,
        userId: req.user._id
      },
      { status },
      { new: true }
    ).populate('products.productId');

    if (!order) {
      return res.status(404).json({ message: 'Order not found' });
    }

    res.json(order);
  } catch (error) {
    console.error('Update order status error:', error);
    res.status(500).json({ message: 'Server error' });
  }
};
