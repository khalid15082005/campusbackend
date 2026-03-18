import Navigation from "../models/Navigation.js";

// SAVE ROUTE
export const saveNavigation = async (req, res) => {
  try {
    const { currentLocation, destination } = req.body;

    const nav = new Navigation({
      currentLocation,
      destination,
    });

    await nav.save();

    res.json({
      message: "Navigation saved",
      data: nav,
    });
  } catch (err) {
    res.status(500).json({ error: err.message });
  }
};

// GET ALL ROUTES
export const getNavigationHistory = async (req, res) => {
  try {
    const data = await Navigation.find().sort({ createdAt: -1 });
    res.json(data);
  } catch (err) {
    res.status(500).json({ error: err.message });
  }
};