import Service from '../models/Service.js';

export const getServices = async (req, res, next) => {
  try {
    const services = await Service.find({ isActive: true }).sort({ order: 1 }).lean();
    res.json({ success: true, data: services });
  } catch (error) { next(error); }
};

export const createService = async (req, res, next) => {
  try {
    const service = await Service.create(req.body);
    res.status(201).json({ success: true, data: service });
  } catch (error) { next(error); }
};
