// controllers/promoController.js
const Promo = require('../models/Promo');

exports.getPromos = async (req, res) => {
  try {
    const promos = await Promo.find({ isActive: true });
    res.json(promos);
  } catch (err) {
    res.status(500).json({ message: err.message });
  }
};

exports.getPromoByPage = async (req, res) => {
  try {
    const promo = await Promo.findOne({ 
      page: req.params.page,
      isActive: true 
    });
    if (!promo) return res.status(404).json({ message: 'No active promo found' });
    res.json(promo);
  } catch (err) {
    res.status(500).json({ message: err.message });
  }
};

exports.createPromo = async (req, res) => {
  try {
    const promo = new Promo(req.body);
    await promo.save();
    res.status(201).json(promo);
  } catch (err) {
    res.status(400).json({ message: err.message });
  }
};

exports.updatePromo = async (req, res) => {
  try {
    const promo = await Promo.findByIdAndUpdate(req.params.id, req.body, { new: true });
    if (!promo) return res.status(404).json({ message: 'Promo not found' });
    res.json(promo);
  } catch (err) {
    res.status(400).json({ message: err.message });
  }
};

exports.deletePromo = async (req, res) => {
  try {
    await Promo.findByIdAndDelete(req.params.id);
    res.json({ message: 'Promo deleted' });
  } catch (err) {
    res.status(500).json({ message: err.message });
  }
};