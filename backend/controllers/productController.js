import { validationResult } from 'express-validator';
import Product from '../models/Product.js';
import cloudinary from '../config/cloudinary.js';

// Get all products for a user
export const getProducts = async (req, res) => {
  try {
   
    const products = await Product.find({ userId: req.user._id }).sort({ createdAt: -1 });

    res.json(products);
  } catch (error) {
    console.error('❌ Get products error:', error);
    res.status(500).json({ message: 'Server error' });
  }
};

// Get single product
export const getProduct = async (req, res) => {
  try {
 
    const product = await Product.findOne({
      _id: req.params.id,
      userId: req.user._id
    });

    if (!product) {
     
      return res.status(404).json({ message: 'Product not found' });
    }

   
    res.json(product);
  } catch (error) {
    console.error('❌ Get product error:', error);
    res.status(500).json({ message: 'Server error' });
  }
};

// Create product
export const createProduct = async (req, res) => {
  try {
  
   

    const errors = validationResult(req);
    if (!errors.isEmpty()) {
      
      return res.status(400).json({ errors: errors.array() });
    }

    const { name, description, price } = req.body;
    let imageData = null;

    // Handle image upload if file is present
    if (req.file) {
      
      
      try {
        // Check Cloudinary configuration
        
        
        // Check if Cloudinary is configured
        if (!process.env.CLOUDINARY_API_KEY) {
          
          return res.status(500).json({ 
            message: 'Image upload is not configured. Please set up Cloudinary credentials in your .env file.' 
          });
        }

      
        // Convert buffer to base64
        const b64 = Buffer.from(req.file.buffer).toString('base64');
        const dataURI = `data:${req.file.mimetype};base64,${b64}`;
        
    
        // Upload to Cloudinary
        const result = await cloudinary.uploader.upload(dataURI, {
          folder: 'billing-app/products',
          resource_type: 'auto'
        });

   

        imageData = {
          url: result.secure_url,
          publicId: result.public_id
        };
      } catch (uploadError) {
        console.error('❌ Cloudinary upload error:', uploadError);
        console.error('📋 Error details:', {
          message: uploadError.message,
          name: uploadError.name,
          http_code: uploadError.http_code,
          error: uploadError.error
        });
        
        return res.status(500).json({ 
          message: 'Error uploading image. Please check your Cloudinary configuration.',
          details: uploadError.message,
          errorType: uploadError.name
        });
      }
    }

    
    const product = new Product({
      name,
      description,
      price,
      image: imageData,
      userId: req.user._id
    });

    await product.save();
   
    res.status(201).json(product);
  } catch (error) {
    console.error('❌ Create product error:', error);
    res.status(500).json({ message: 'Server error' });
  }
};

// Update product
export const updateProduct = async (req, res) => {
  try {
  

    const errors = validationResult(req);
    if (!errors.isEmpty()) {
      
      return res.status(400).json({ errors: errors.array() });
    }

    const { name, description, price } = req.body;

    let product = await Product.findOne({
      _id: req.params.id,
      userId: req.user._id
    });

    if (!product) {
     
      return res.status(404).json({ message: 'Product not found' });
    }



    // Handle image upload if new file is present
    if (req.file) {
      
      
      try {
        // Delete old image from Cloudinary if it exists
        if (product.image && product.image.publicId) {
         
          await cloudinary.uploader.destroy(product.image.publicId);
       
        }

 
        // Convert buffer to base64
        const b64 = Buffer.from(req.file.buffer).toString('base64');
        const dataURI = `data:${req.file.mimetype};base64,${b64}`;
        
      
        // Upload new image to Cloudinary
        const result = await cloudinary.uploader.upload(dataURI, {
          folder: 'billing-app/products',
          resource_type: 'auto'
        });

        

        product.image = {
          url: result.secure_url,
          publicId: result.public_id
        };
      } catch (uploadError) {
        console.error('❌ Cloudinary upload error during update:', uploadError);
        console.error('📋 Error details:', {
          message: uploadError.message,
          name: uploadError.name,
          http_code: uploadError.http_code
        });
        return res.status(500).json({ 
          message: 'Error uploading image',
          details: uploadError.message 
        });
      }
    }

   
    product.name = name || product.name;
    product.description = description || product.description;
    product.price = price || product.price;

    await product.save();
    
    res.json(product);
  } catch (error) {
    console.error('❌ Update product error:', error);
    res.status(500).json({ message: 'Server error' });
  }
};

// Delete product
export const deleteProduct = async (req, res) => {
  try {
   
    
    const product = await Product.findOne({
      _id: req.params.id,
      userId: req.user._id
    });

    if (!product) {
 
      return res.status(404).json({ message: 'Product not found' });
    }

    

    // Delete image from Cloudinary if it exists
    if (product.image && product.image.publicId) {
      
      try {
        await cloudinary.uploader.destroy(product.image.publicId);
       
      } catch (cloudinaryError) {
        console.error('❌ Error deleting from Cloudinary:', cloudinaryError);
        // Continue with product deletion even if Cloudinary deletion fails
      }
    } else {
      console.error('⚠️ No image to delete from Cloudinary');
    }

    await Product.findByIdAndDelete(req.params.id);
   
    res.json({ message: 'Product removed' });
  } catch (error) {
    console.error('❌ Delete product error:', error);
    res.status(500).json({ message: 'Server error' });
  }
};

// Test Cloudinary configuration
