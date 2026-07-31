const Extra = require("../models/Extra");
const Hotel = require("../models/Hotel");

let extraController = {};

// Listar todos os extras
extraController.listAll = async (req, res) => {
  try {
    const extras = await Extra.find();
    res.status(200).json(extras);
  } catch (err) {
    res.status(500).json({ error: err.message });
  }
};

// Obter um extra por ID
extraController.getById = async (req, res) => {
  try {
    const extra = await Extra.findById(req.params.id);
    if (!extra) {
      return res.status(404).json({ error: "Extra not found" });
    }
    res.status(200).json(extra);
  } catch (err) {
    res.status(500).json({ error: err.message });
  }
};

// Criar um novo extra e associar aos hotéis especificados
extraController.create = async (req, res) => {
  try {
      const extra = new Extra(req.body); // Cria uma nova instância de Extra com os dados do corpo da requisição
      const savedExtra = await extra.save(); // Salva o extra no banco de dados

      res.status(201).json(savedExtra);
  } catch (err) {
      res.status(400).json({ error: err.message });
  }
};

// Atualizar um extra por ID
extraController.update = async (req, res) => {
  try {
    const extra = await Extra.findByIdAndUpdate(
      req.params.id,
      req.body,
      { new: true, runValidators: true }
    );

    if (!extra) {
      return res.status(404).json({ error: "Extra not found" });
    }

    res.status(200).json(extra);
  } catch (err) {
    res.status(400).json({ error: err.message });
  }
};

// Remover um extra por ID e removê-lo do array de extras do hotel
extraController.remove = async (req, res) => {
  try {
    const extra = await Extra.findById(req.params.id);

    if (!extra) {
      return res.status(404).json({ error: "Extra not found" });
    }

    // Busca pelo único hotel (assumindo que existe apenas um hotel na base de dados)
    const hotel = await Hotel.findOne();

    if (!hotel) {
      return res.status(404).json({ error: "Hotel not found" });
    }

    // Remove o ID do extra do array de extras do hotel
    const index = hotel.extras.indexOf(extra._id);
    if (index > -1) {
      hotel.extras.splice(index, 1);
    }

    await hotel.save(); // Salva o hotel após remover o ID do extra

    // Remove o extra do banco de dados
    await Extra.findByIdAndDelete(req.params.id);

    res.status(200).json({ message: "Extra removed successfully" });
  } catch (err) {
    res.status(500).json({ error: err.message });
  }
};

module.exports = extraController;
