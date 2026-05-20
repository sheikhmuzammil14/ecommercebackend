import express from 'express';
import { createCategory, getAllCategories, getCategoryById, updateCategory, deleteCategory } from '../Controllers/CategoryController.js';
import { upload } from '../Utils/UploadImage.js';

const router = express.Router();

router.post('/create', upload.single('image'), createCategory);
router.get('/all', getAllCategories);
router.get('/:id', getCategoryById);
router.put('/update/:id', upload.single('image'), updateCategory);
router.delete('/delete/:id', deleteCategory);

export default router;
