import express from 'express';
import { 
    createProduct, 
    getAllProducts, 
    getProductById, 
    updateProduct, 
    deleteProduct 
} from '../Controllers/ProductController.js';
import { upload } from '../Utils/UploadImage.js';

const router = express.Router();

// Product Routes
router.post('/', upload.array('images', 10), createProduct); // Up to 10 images
router.get('/', getAllProducts);
router.get('/:id', getProductById);
router.put('/:id', upload.array('images', 10), updateProduct);
router.delete('/:id', deleteProduct);

export default router;
