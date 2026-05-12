import { askAI } from '../ai/ai.service.js';

export const chat = async (req, res, next) => {
  try {
    const { message } = req.body;
    const response = await askAI(message);
    res.json(response);
  } catch (err) {
    next(err);
  }
};