import mongoose from 'mongoose';

const productSchema = new mongoose.Schema({
    name: {
        type: String,
        required: [true, 'Product name is required'],
        trim: true
    },
    description: {
        type: String,
        required: [true, 'Description is required']
    },
    qty: {
        type: Number,
        required: [true, 'Quantity is required'],
        default: 0
    },
    size: {
        type: [String],
        required: [true, 'At least one size is required']
    },
    price: {
        type: Number,
        required: [true, 'Price is required']
    },
    color: {
        type: [String],
        required: [true, 'At least one color is required']
    },
    discount: {
        type: Number,
        default: 0
    },
    discountPrice: {
        type: Number
    },
    images: {
        type: [String],
        validate: [arrayMinLength, 'At least 1 image is required']
    },
    ptype: {
        type: String,
        required: [true, 'Product type is required']
    },
    catid: {
        type: mongoose.Schema.Types.ObjectId,
        ref: 'Category',
        required: [true, 'Category ID is required']
    }
}, {
    timestamps: true
});

function arrayMinLength(val) {
    return val.length >= 1;
}

// Pre-save hook to calculate discountPrice
productSchema.pre('save', function() {
    if (this.price && this.discount >= 0) {
        this.discountPrice = this.price - (this.price * (this.discount / 100));
    }
});

const Product = mongoose.model('Product', productSchema);

export default Product;
