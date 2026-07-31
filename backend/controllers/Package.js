const Package = require("../models/Package");

let packageController = {};

// Listar todos os pacotes
packageController.listAll = async (req, res) => {
  try {
    const packages = await Package.find();
    res.status(200).json(packages);
  } catch (err) {
    res.status(500).json({ error: err.message });
  }
};

// Obter um pacote por ID
packageController.getById = async (req, res) => {
  try {
    const pkg = await Package.findById(req.params.id);
    if (!pkg) {
      return res.status(404).json({ error: "Package not found" });
    }
    res.status(200).json(pkg);
  } catch (err) {
    res.status(500).json({ error: err.message });
  }
};

// Criar um novo pacote
packageController.create = async (req, res) => {
  try {
    const pkg = new Package(req.body);
    const savedPackage = await pkg.save();
    res.status(201).json(savedPackage);
  } catch (err) {
    res.status(400).json({ error: err.message });
  }
};

// Atualizar um pacote por ID
packageController.update = async (req, res) => {
  try {
    const pkg = await Package.findByIdAndUpdate(
      req.params.id,
      req.body,
      { new: true, runValidators: true }
    );

    if (!pkg) {
      return res.status(404).json({ error: "Package not found" });
    }

    res.status(200).json(pkg);
  } catch (err) {
    res.status(400).json({ error: err.message });
  }
};

// Remover um pacote por ID
packageController.remove = async (req, res) => {
  try {
    const pkg = await Package.findByIdAndDelete(req.params.id);

    if (!pkg) {
      return res.status(404).json({ error: "Package not found" });
    }

    res.status(200).json({ message: "Package removed successfully" });
  } catch (err) {
    res.status(500).json({ error: err.message });
  }
};

module.exports = packageController;
