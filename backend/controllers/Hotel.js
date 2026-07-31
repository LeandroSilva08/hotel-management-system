const Hotel = require("../models/Hotel");
const Bedroom = require("../models/Bedroom");
const Extra = require("../models/Extra");

let hotelController = {};

// Criar um novo hotel
hotelController.createHotel = async (req, res) => {
    const { name, address } = req.body;

    try {
        const hotel = new Hotel({ name, address });
        await hotel.save();
        return res.status(201).json({ message: "Hotel created successfully", hotel });
    } catch (err) {
        res.status(500).json({ error: err.message });
    }
};

// Retornar todos os hotéis
hotelController.getAllHotels = async (req, res) => {
    try {
        const hotels = await Hotel.find()
            .populate({
                path: 'bedrooms',
                populate: [
                    { path: 'packages' },
                    { path: 'features' }
                ]
            })
            .populate('extras');

        res.status(200).json(hotels);
    } catch (err) {
        res.status(500).json({ error: err.message });
    }
};

// Retornar um hotel específico
hotelController.getHotel = async (req, res) => {
    const  hotelId = req.params.id;

    try {
        const hotel = await Hotel.findById(hotelId).populate("bedrooms").populate("extras");
        if (!hotel) {
            return res.status(404).json({ error: "Hotel not found" });
        }
        res.status(200).json(hotel);
    } catch (err) {
        res.status(500).json({ error: err.message });
    }
};

// Atualizar um hotel específico
hotelController.updateHotel = async (req, res) => {
    const  hotelId  = req.params;
    const { name, address, bedrooms, extras } = req.body;

    try {
        // Verifica se todos os quartos e extras fornecidos existem
        if (bedrooms) {
            const bedroomDocs = await Bedroom.find({ _id: { $in: bedrooms } });
            if (bedroomDocs.length !== bedrooms.length) {
                return res.status(400).json({ error: "Some bedrooms do not exist." });
            }
        }

        if (extras) {
            const extraDocs = await Extra.find({ _id: { $in: extras } });
            if (extraDocs.length !== extras.length) {
                return res.status(400).json({ error: "Some extras do not exist." });
            }
        }

        const hotel = await Hotel.findByIdAndUpdate(
            hotelId,
            { $set: { name, address, bedrooms, extras } },
            { new: true }
        );

        if (!hotel) {
            return res.status(404).json({ error: "Hotel not found" });
        }

        res.status(200).json(hotel);
    } catch (err) {
        res.status(400).json({ error: err.message });
    }
};

// Listar todos os quartos de um hotel específico
hotelController.listBedrooms = async (req, res) => {
    const  hotelId  = req.params;

    try {
        const hotel = await Hotel.findById(hotelId).populate("bedrooms");
        if (!hotel) {
            return res.status(404).json({ error: "Hotel not found" });
        }
        res.status(200).json(hotel.bedrooms);
    } catch (err) {
        res.status(500).json({ error: err.message });
    }
};

// Listar todos os extras de um hotel específico
hotelController.listExtras = async (req, res) => {
    const  hotelId  = req.params;

    try {
        const hotel = await Hotel.findById(hotelId).populate("extras");
        if (!hotel) {
            return res.status(404).json({ error: "Hotel not found" });
        }
        res.status(200).json(hotel.extras);
    } catch (err) {
        res.status(500).json({ error: err.message });
    }
};

hotelController.deleteExtra = async ( req, res) =>{
    try {
        const hotelId = req.params.id;
        const extraId = req.params.extraid;

        const hotel = await Hotel.findById(hotelId);

        if (!hotel) {
            return res.status(404).json({ message: 'Hotel not found' });
        }

        const extraIndex = hotel.extras.findIndex(extra => extra._id.toString() === extraId);
        
        if (extraIndex === -1) {
            return res.status(404).json({ message: 'Extra not found' });
        }

        hotel.extras.splice(extraIndex, 1);
        await hotel.save();

        res.status(200).json({ message: 'Extra deleted successfully' });
    } catch (error) {
        res.status(500).json({ message: 'Server error', error });
    }
};

hotelController.addExtra = async (req, res) => {
    try {
        const hotelId = req.params.id;
        const extraId = req.params.extraid;

        const hotel = await Hotel.findById(hotelId);

        if (!hotel) {
            return res.status(404).json({ message: 'Hotel not found' });
        }

        const extra = await Extra.findById(extraId);
        if (!extra) {
            return res.status(404).json({ message: 'Extra not found' });
        }

        // Verifica se o extra já está presente no hotel
        if (hotel.extras.includes(extraId)) {
            return res.status(400).json({ message: 'Extra already added to the hotel' });
        }

        hotel.extras.push(extraId); // Adiciona o ID do extra ao array de extras do hotel
        await hotel.save();

        res.status(201).json({ message: 'Extra added successfully', hotel });
    } catch (error) {
        console.error('Error adding extra:', error);
        res.status(500).json({ message: 'Server error', error });
    }
};


module.exports = hotelController;
