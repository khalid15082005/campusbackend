import mongoose from "mongoose";

const navigationSchema = new mongoose.Schema({
  currentLocation: {
    name: String,
    lat: Number,
    lng: Number,
  },
  destination: {
    name: String,
    lat: Number,
    lng: Number,
  },
  createdAt: {
    type: Date,
    default: Date.now,
  },
});

export default mongoose.model("Navigation", navigationSchema);