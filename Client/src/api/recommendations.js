import axiosInstance from './axiosInstance.js';

export const fetchRecommendations = async (preferences) => {
  const { data } = await axiosInstance.post('/recommendations', preferences);
  return data;
};
