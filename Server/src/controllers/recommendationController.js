import Car from '../models/Car.js';
import { getRecommendations } from '../services/recommendationEngine.js';
import { generateKeyReasons } from '../services/reasonGenerator.js';

export const getCarRecommendations = async (req, res, next) => {
  try {
    const preferences = req.body;
    const cars = await Car.find().lean();

    if (cars.length === 0) {
      return res.status(500).json({
        success: false,
        message: 'Car dataset is empty. Run npm run seed in the Server directory.',
      });
    }

    const ranked = getRecommendations(cars, preferences, 3);

    const recommendations = ranked.map((item) => ({
      rank: item.rank,
      car: item.car,
      matchPercentage: item.matchPercentage,
      keyReasons: generateKeyReasons(item.breakdown, preferences, item.car),
    }));

    res.json({
      success: true,
      preferences,
      recommendations,
    });
  } catch (error) {
    next(error);
  }
};
