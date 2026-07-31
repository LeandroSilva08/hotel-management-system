const Bedroom = require("../models/Bedroom");
const Package = require("../models/Package");
const RoomFeatures = require("../models/RoomFeatures");
const Hotel = require("../models/Hotel");

let bedroomController = {};

/* List all bedrooms */
bedroomController.list = (req, res) => {
  Bedroom.find()
    .populate('packages') // Adiciona o populate para packages
    .populate('features') // Adiciona o populate para features
    .exec()
    .then((bedrooms) => {
      res.status(200).json(bedrooms);
    })
    .catch((err) => {
      res.status(500).json({ error: err.message });
    });
};

/* Filter list */
bedroomController.list_filter = (req, res) => {
  const filter = req.body.filter || {}; // exemplo de filtro, ajuste conforme necessário

  Bedroom.find(filter)
    .exec()
    .then((bedrooms) => {
      res.status(200).json(bedrooms);
    })
    .catch((err) => {
      res.status(500).json({ error: err.message });
    });
};

// Criar um novo quarto e adicioná-lo ao array de bedrooms do hotel
bedroomController.create = async (req, res) => {
  try {
    const hotelId  = req.params.hotelId; // Obtenha o hotelId dos parâmetros da URL
    const bedroom = new Bedroom(req.body); // Cria uma nova instância de Bedroom com os dados do corpo da requisição
    const savedBedroom = await bedroom.save(); // Salva o quarto no banco de dados

    // Busca pelo hotel pelo hotelId
    const hotel = await Hotel.findById(hotelId);

    console.log(hotel);

    if (!hotel) {
      return res.status(404).json({ message: 'Hotel not found' });
    }

    // Adiciona o ID do quarto ao array de bedrooms do hotel
    hotel.bedrooms.push(savedBedroom._id);
    await hotel.save(); // Salva o hotel com o novo quarto associado

    res.status(201).json(savedBedroom);
  } catch (err) {
    res.status(400).json({ error: err.message });
  }
};

/* View a bedroom */
bedroomController.view = async (req, res) => {
  const  bedroomId = req.params.id;

    try {
        const bedroom = await Bedroom.findById(bedroomId).populate("packages").populate("features");
        if (!bedroom) {
            return res.status(404).json({ error: "Bedroom not found" });
        }
        res.status(200).json(bedroom);
    } catch (err) {
        res.status(500).json({ error: err.message });
    }
};

/* Update bedroom */
bedroomController.update = (req, res) => {
  Bedroom.findByIdAndUpdate(req.params.id, req.body, { new: true })
    .then((bedroom) => {
      if (!bedroom) {
        return res.status(404).json({ error: "Bedroom not found" });
      }
      res.status(200).json(bedroom);
    })
    .catch((err) => {
      res.status(400).json({ error: err.message });
    });
};

/* Delete bedroom */
bedroomController.delete = (req, res) => {
  Bedroom.findByIdAndDelete(req.params.id)
    .then((result) => {
      if (!result) {
        return res.status(404).json({ error: "Bedroom not found" });
      }
      res.status(200).json({ message: "Bedroom deleted successfully" });
    })
    .catch((err) => {
      res.status(500).json({ error: err.message });
    });
};

bedroomController.status = (req, res) => {
  const id = req.params.id;

  Bedroom.findById(id)
    .then((bedroom) => {
      if (!bedroom) {
        return res.status(404).json({ error: "Quarto não encontrado" });
      }

      // Alterna o estado de ativo para inativo e vice-versa
      bedroom.active = !bedroom.active;

      bedroom.save() 
        .then((updatedBedroom) => {
          res.status(200).json({ message: "Estado do quarto atualizado com sucesso", employee: updatedBedroom });
        })
        .catch((err) => {
          console.error(err);
          res.status(500).json({ error: "Erro ao atualizar estado do quarto" });
        });
    })
    .catch((err) => {
      console.error(err);
      res.status(500).json({ error: "Erro ao procurar quarto" });
    });
};

bedroomController.deletePackage = async (req, res) => {
  console.log(req.params);
  try {
    const bedroomId = req.params.id;
    const packageId = req.params.packageId;

    const bedroom = await Bedroom.findById(bedroomId);

    if (!bedroom) {
      return res.status(404).json({ message: 'Bedroom not found' });
    }

    const packageIndex = bedroom.packages.findIndex(pkg => pkg._id.toString() === packageId);

    if (packageIndex === -1) {
      return res.status(404).json({ message: 'Package not found' });
    }

    bedroom.packages.splice(packageIndex, 1);
    await bedroom.save();

    res.status(200).json({ message: 'Package deleted successfully' });
  } catch (error) {
    res.status(500).json({ message: 'Server error', error });
  }
};

bedroomController.addPackage = async (req, res) => {
  try {
    const bedroomId = req.params.id;
    const packageId = req.params.packageId;

    const bedroom = await Bedroom.findById(bedroomId);

    if (!bedroom) {
      return res.status(404).json({ message: 'Bedroom not found' });
    }

    const pkg = await Package.findById(packageId);
    if (!pkg) {
      return res.status(404).json({ message: 'Package not found' });
    }

    if (bedroom.packages.includes(packageId)) {
      return res.status(400).json({ message: 'Package already added to the bedroom' });
    }

    bedroom.packages.push(packageId);
    await bedroom.save();

    res.status(201).json({ message: 'Package added successfully', bedroom });
  } catch (error) {
    console.error('Error adding package:', error);
    res.status(500).json({ message: 'Server error', error });
  }
};

bedroomController.deleteFeature = async (req, res) => {
  console.log(req.params);
  try {
    const bedroomId = req.params.id;
    const featureId = req.params.featureId;

    const bedroom = await Bedroom.findById(bedroomId);

    if (!bedroom) {
      return res.status(404).json({ message: 'Bedroom not found' });
    }

    const featureIndex = bedroom.features.findIndex(feature => feature._id.toString() === featureId);

    if (featureIndex === -1) {
      return res.status(404).json({ message: 'Feature not found' });
    }

    bedroom.features.splice(featureIndex, 1);
    await bedroom.save();

    res.status(200).json({ message: 'Feature deleted successfully' });
  } catch (error) {
    res.status(500).json({ message: 'Server error', error });
  }
};

bedroomController.addFeatures = async (req, res) => {
  try {
    const bedroomId = req.params.id;
    const featureIds = req.body.featureIds; // Expecting an array of feature IDs

    const bedroom = await Bedroom.findById(bedroomId);

    if (!bedroom) {
      return res.status(404).json({ message: 'Bedroom not found' });
    }

    for (const featureId of featureIds) {
      const feature = await RoomFeatures.findById(featureId);
      if (!feature) {
        return res.status(404).json({ message: `Feature with id ${featureId} not found` });
      }

      if (bedroom.features.includes(featureId)) {
        continue; // Skip if feature already added
      }

      bedroom.features.push(featureId);
    }

    await bedroom.save();

    res.status(201).json({ message: 'Features added successfully', bedroom });
  } catch (error) {
    console.error('Error adding features:', error);
    res.status(500).json({ message: 'Server error', error });
  }
};

module.exports = bedroomController;
