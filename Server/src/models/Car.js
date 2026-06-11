import mongoose from 'mongoose';

const carSchema = new mongoose.Schema(
  {
    name: { type: String, required: true },
    brand: { type: String, required: true },
    price: { type: Number, required: true },
    fuelType: {
      type: String,
      enum: ['petrol', 'diesel', 'cng', 'electric', 'hybrid'],
      required: true,
    },
    seatingCapacity: { type: Number, required: true },
    mileage: { type: Number, required: true },
    safetyRating: { type: Number, required: true, min: 1, max: 5 },
    bodyType: { type: String, required: true },
    cityScore: { type: Number, required: true, min: 1, max: 10 },
    highwayScore: { type: Number, required: true, min: 1, max: 10 },
    imageUrl: { type: String, default: '' },
    features: [{ type: String }],
  },
  { timestamps: true }
);

export default mongoose.model('Car', carSchema);
