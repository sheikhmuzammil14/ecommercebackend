import Banner from '../Models/bannerschema.js';
import { uploadImage } from '../Utils/UploadImage.js';

// Create Banner
export const createBanner = async (req, res) => {
    try {
        const { title, des } = req.body;
        
        if (!req.file) {
            return res.status(400).json({ message: 'Image is required' });
        }

        const result = await uploadImage(req.file.buffer);
        
        const banner = new Banner({
            title,
            des,
            imageurl: result.secure_url
        });

        await banner.save();
        res.status(201).json({ success: true, banner });
    } catch (error) {
        res.status(500).json({ success: false, message: error.message });
    }
};

// Get All Banners
export const getAllBanners = async (req, res) => {
    try {
        const banners = await Banner.find();
        res.status(200).json({ success: true, banners });
    } catch (error) {
        res.status(500).json({ success: false, message: error.message });
    }
};

// Get Banner By ID
export const getBannerById = async (req, res) => {
    try {
        const banner = await Banner.findById(req.params.id);
        if (!banner) return res.status(404).json({ message: 'Banner not found' });
        res.status(200).json({ success: true, banner });
    } catch (error) {
        res.status(500).json({ success: false, message: error.message });
    }
};

// Update Banner
export const updateBanner = async (req, res) => {
    try {
        const { title, des } = req.body;
        let updateData = { title, des };

        if (req.file) {
            const result = await uploadImage(req.file.buffer);
            updateData.imageurl = result.secure_url;
        }

        const banner = await Banner.findByIdAndUpdate(req.params.id, updateData, { new: true });
        if (!banner) return res.status(404).json({ message: 'Banner not found' });
        
        res.status(200).json({ success: true, banner });
    } catch (error) {
        res.status(500).json({ success: false, message: error.message });
    }
};

// Delete Banner
export const deleteBanner = async (req, res) => {
    try {
        const banner = await Banner.findByIdAndDelete(req.params.id);
        if (!banner) return res.status(404).json({ message: 'Banner not found' });
        res.status(200).json({ success: true, message: 'Banner deleted successfully' });
    } catch (error) {
        res.status(500).json({ success: false, message: error.message });
    }
};
