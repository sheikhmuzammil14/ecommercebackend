import mongoose from 'mongoose';

const bannerSchema = new mongoose.Schema({
    title: {
        type: String,
        required: [true, 'Banner title is required'],
        trim: true
    },
    des: {
        type: String,
        required: [true, 'Description is required']
    },
    imageurl: {
        type: String,
        required: [true, 'Image URL is required']
    }
}, {
    timestamps: true
});

const Banner = mongoose.model('Banner', bannerSchema);

export default Banner;
