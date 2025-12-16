import mongoose from 'mongoose';

const TailorSchema = new mongoose.Schema(
  {
    name: {
      type: String,
      required: true,
      trim: true,
    },

    email: {
      type: String,
      required: true,
      unique: true,
      lowercase: true,
      trim: true,
    },

    password: {
      type: String,
      required: true,
      minlength: 6,
    },

    shopName: {
      type: String,
      required: true,
      trim: true,
    },

    address: {
      type: String,
      required: true,
      trim: true,
    },

    phoneNumber: {
      type: String,
      required: true,
      minlength: 10,
      maxlength: 12,
    },

    whatsappNo: {
      type: String,
      required: true,
      minlength: 10,
      maxlength: 12,
    },
    city:{
        type: String,
        required: true,
        trim: true,
        
    }
  },
  {
    timestamps: true,
  }
);

export default mongoose.model('Tailor', TailorSchema);
