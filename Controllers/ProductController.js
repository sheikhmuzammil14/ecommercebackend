import Product from '../Models/productschema.js';
import { uploadImage } from '../Utils/UploadImage.js';

// Create Product
export const createProduct = async (req, res) => {
    try {
        const { name, description, qty, size, price, color, discount, ptype, catid } = req.body;
        
        if (!req.files || req.files.length < 1) {
            return res.status(400).json({ message: 'At least 1 image is required' });
        }

        // Upload all images to Cloudinary
        const uploadPromises = req.files.map(file => uploadImage(file.buffer));
        const uploadResults = await Promise.all(uploadPromises);
        const imageUrls = uploadResults.map(result => result.secure_url);

        const product = new Product({
            name,
            description,
            qty,
            size: typeof size === 'string' ? JSON.parse(size) : (size || []),
            price,
            color: typeof color === 'string' ? JSON.parse(color) : (color || []),
            discount,
            images: imageUrls,
            ptype,
            catid
        });

        await product.save();
        res.status(201).json({ success: true, product });
    } catch (error) {
        console.error("Error creating product:", error);
        res.status(500).json({ success: false, message: error.message });
    }
};

// Get All Products
export const getAllProducts = async (req, res) => {
    try {
        const products = await Product.find().populate('catid');
        res.status(200).json({ success: true, products });
    } catch (error) {
        res.status(500).json({ success: false, message: error.message });
    }
};

// Get Product By ID
export const getProductById = async (req, res) => {
    try {
        const product = await Product.findById(req.params.id).populate('catid');
        if (!product) return res.status(404).json({ message: 'Product not found' });
        res.status(200).json({ success: true, product });
    } catch (error) {
        res.status(500).json({ success: false, message: error.message });
    }
};

// Update Product
export const updateProduct = async (req, res) => {
    try {
        const { name, description, qty, size, price, color, discount, ptype, catid } = req.body;
        let updateData = { 
            name, 
            description, 
            qty, 
            price, 
            discount, 
            ptype, 
            catid 
        };

        if (size) updateData.size = JSON.parse(size);
        if (color) updateData.color = JSON.parse(color);

        if (req.files && req.files.length > 0) {
            const uploadPromises = req.files.map(file => uploadImage(file.buffer));
            const uploadResults = await Promise.all(uploadPromises);
            updateData.images = uploadResults.map(result => result.secure_url);
        }

        const product = await Product.findByIdAndUpdate(req.params.id, updateData, { new: true });
        if (!product) return res.status(404).json({ message: 'Product not found' });
        
        res.status(200).json({ success: true, product });
    } catch (error) {
        res.status(500).json({ success: false, message: error.message });
    }
};

// Delete Product
export const deleteProduct = async (req, res) => {
    try {
        const product = await Product.findByIdAndDelete(req.params.id);
        if (!product) return res.status(404).json({ message: 'Product not found' });
        res.status(200).json({ success: true, message: 'Product deleted successfully' });
    } catch (error) {
        res.status(500).json({ success: false, message: error.message });
    }
};
