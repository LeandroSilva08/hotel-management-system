const RoomFeatures = require("../models/RoomFeatures");

let roomFeaturesController = {};

// Listar todas as características dos quartos
roomFeaturesController.listAll = async (req, res) => {
  try {
    const features = await RoomFeatures.find();
    res.status(200).json(features);
  } catch (err) {
    res.status(500).json({ error: err.message });
  }
};

// Obter características de um quarto por ID
roomFeaturesController.getById = async (req, res) => {
  try {
    const feature = await RoomFeatures.findById(req.params.id);
    if (!feature) {
      return res.status(404).json({ error: "Room feature not found" });
    }
    res.status(200).json(feature);
  } catch (err) {
    res.status(500).json({ error: err.message });
  }
};

// Criar novas características de quarto
roomFeaturesController.create = async (req, res) => {
  try {
    const feature = new RoomFeatures(req.body);
    const savedFeature = await feature.save();
    res.status(201).json(savedFeature);
  } catch (err) {
    res.status(400).json({ error: err.message });
  }
};

// Atualizar características de um quarto por ID
roomFeaturesController.update = async (req, res) => {
  try {
    const feature = await RoomFeatures.findByIdAndUpdate(
      req.params.id,
      req.body,
      { new: true, runValidators: true }
    );

    if (!feature) {
      return res.status(404).json({ error: "Room feature not found" });
    }

    res.status(200).json(feature);
  } catch (err) {
    res.status(400).json({ error: err.message });
  }
};

// Remover características de um quarto por ID
roomFeaturesController.remove = async (req, res) => {
  try {
    const feature = await RoomFeatures.findByIdAndDelete(req.params.id);

    if (!feature) {
      return res.status(404).json({ error: "Room feature not found" });
    }

    res.status(200).json({ message: "Room feature removed successfully" });
  } catch (err) {
    res.status(500).json({ error: err.message });
  }
};

module.exports = roomFeaturesController;
