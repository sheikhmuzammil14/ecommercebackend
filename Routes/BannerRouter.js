import express from 'express';
import { createBanner, getAllBanners, getBannerById, updateBanner, deleteBanner } from '../Controllers/BannerController.js';
import { upload } from '../Utils/UploadImage.js';

const router = express.Router();

router.post('/create', upload.single('image'), createBanner);
router.get('/all', getAllBanners);
router.get('/:id', getBannerById);
router.patch('/update/:id', upload.single('image'), updateBanner);
router.delete('/delete/:id', deleteBanner);

export default router;
