const Reservation = require('../models/Reservation');
const Hotel = require('../models/Hotel');
const Bedroom = require('../models/Bedroom');
const upload = require('../upload/UploadImage');
const multer = require('multer');
const Client = require('../models/Client');


let reservationController = {};

reservationController.list = async (req, res) => {
  try {
    const reservations = await Reservation.find()
      .populate('client') // Popula o campo 'client' com os dados do modelo 'Client'
      .populate('hotel')
      .populate('bedroom') // Popula o campo 'bedroom' com os dados do modelo 'Bedroom'
      .populate('extras') // Popula o campo 'extras' com os dados do modelo 'Extra'
      .populate('selectedBedroomPackages') // Popula o campo 'selectedBedroomPackages' com os dados do modelo 'Package'
      .populate('discount'); // Popula o campo 'discounts' com os dados do modelo 'Discount'

    res.status(200).json(reservations);
  } catch (err) {
    res.status(500).json({ error: err.message });
  }
};

reservationController.listperClient = async (req, res) => {
  const clientId = req.params.id; // Recebe clientId dos parâmetros da requisição
  try {
    let reservations;
    if (clientId) {
      reservations = await Reservation.find({ client: clientId })
        .populate('client') // Popula o campo 'client' com os dados do modelo 'Client'
        .populate('hotel')
        .populate('bedroom') // Popula o campo 'bedroom' com os dados do modelo 'Bedroom'
        .populate('extras') // Popula o campo 'extras' com os dados do modelo 'Extra'
        .populate('selectedBedroomPackages') // Popula o campo 'selectedBedroomPackages' com os dados do modelo 'Package'
        .populate('discount'); // Popula o campo 'discounts' com os dados do modelo 'Discount'

      res.status(200).json(reservations);
    } else {
      res.status(400).json({ error: 'Client ID is required.' });
    }
  } catch (err) {
    console.error(err);
    res.status(500).json({ error: 'Server error' });
  }
};

reservationController.getReservation = async (req, res) => {
  const reservationId  = req.params.id; // Obtém o ID da reserva dos parâmetros da URL

  try {
    const reservation = await Reservation.findById(reservationId)
      .populate('client') // Popula o campo 'client' com os dados do modelo 'Client'
      .populate('hotel')
      .populate('bedroom') // Popula o campo 'bedroom' com os dados do modelo 'Bedroom'
      .populate('extras') // Popula o campo 'extras' com os dados do modelo 'Extra'
      .populate('selectedBedroomPackages') // Popula o campo 'selectedBedroomPackages' com os dados do modelo 'Package'
      .populate('discount'); // Popula o campo 'discounts' com os dados do modelo 'Discount'

    if (!reservation) {
      return res.status(404).json({ error: 'Reservation not found' });
    }

    res.status(200).json(reservation);
  } catch (err) {
    res.status(500).json({ error: err.message });
  }
};
reservationController.getSimpleReservation = async (req, res) => {
  const reservationId = req.params.id;

  try {
    const reservation = await Reservation.findById(reservationId);

    if (!reservation) {
      return res.status(404).json({ error: 'Reservation not found' });
    }

    res.status(200).json(reservation);
  } catch (err) {
    res.status(500).json({ error: err.message });
  }
};

reservationController.markAsConfirmed = async (req, res) => {
  const reservationId = req.params.id; // Obtém o ID da reserva dos parâmetros da URL

  try {
    const reservation = await Reservation.findById(reservationId);
    if (reservation.status === 'Pending') {
      reservation.status = 'Confirmed';
      await reservation.save();
      res.status(200).json({ message: 'Reservation confirmed successfully', reservation });
    } else {
      res.status(400).json({ message: 'Reservation is not in a pending state' });
    }
  } catch (err) {
    res.status(500).json({ error: err.message });
  }
};


reservationController.markAsCanceled = async (req, res) => {
  const reservationId = req.params.id; // Obtém o ID da reserva dos parâmetros da URL

  try {
    const reservation = await Reservation.findById(reservationId);
    if (reservation.status === 'Pending') {
      reservation.status = 'Canceled';
      await reservation.save();
      res.status(200).json({ message: 'Reservation canceled successfully', reservation });
    } else {
      res.status(400).json({ message: 'Reservation is not in a pending state' });
    }
  } catch (err) {
    res.status(500).json({ error: err.message });
  }
};

reservationController.markAsPaid = async (req, res) => {
  const reservationId = req.params.id; // Obtém o ID da reserva dos parâmetros da URL

  try {
    const reservation = await Reservation.findById(reservationId);
    if (!reservation) {
      return res.status(404).json({ message: 'Reservation not found' });
    }

    if (reservation.status === 'Confirmed') {
      reservation.status = 'Paid';
      await reservation.save();
      return res.status(200).json({ message: 'Reservation marked as paid successfully', reservation });
    } else {
      return res.status(400).json({ message: 'Reservation is not in a confirmed state' });
    }
  } catch (err) {
    return res.status(500).json({ error: err.message });
  }
};

reservationController.startDateequalsAtualDate = async (req, res) => {
  try {
    // Busca todas as reservas
    const reservations = await Reservation.find();

    // Obtém a data atual
    const currentDate = new Date();

    // Itera sobre todas as reservas
    for (let reservation of reservations) {
      // Verifica se a reserva está pendente e se a data de início é igual ou anterior à data atual
      if (reservation.status === 'Pending' && new Date(reservation.startDate) <= currentDate) {
        reservation.status = 'Confirmed'; // Altera o status para 'Confirmed'
        await reservation.save(); // Salva a reserva modificada no banco de dados
      }
    }

    res.status(200).json({ message: 'Reservations confirmed successfully' });
  } catch (err) {
    res.status(500).json({ error: err.message });
  }
};

reservationController.checkAvailableBedrooms = async (req, res) => {
  const { startDate, endDate } = req.body;
  const hotelId = req.params.id;

  try {
    // Encontrar todos os quartos que pertencem ao hotel com o ID fornecido
    const hotel = await Hotel.findById(hotelId).populate('bedrooms'); // Popula os quartos do hotel
    if (!hotel) {
      return res.status(404).json({ error: 'Hotel not found' });
    }

    const hotelBedrooms = hotel.bedrooms;

    // Filtrar quartos que não estão reservados no intervalo de tempo fornecido
    const availableBedrooms = [];

    for (let i = 0; i < hotelBedrooms.length; i++) {
      const bedroom = hotelBedrooms[i];
      const isReserved = await isBedroomReserved(bedroom._id, startDate, endDate);
      if (!isReserved) {
        availableBedrooms.push(bedroom);
      }
    }

    res.status(200).json(availableBedrooms);
  } catch (err) {
    res.status(500).json({ error: err.message });
  }
};

// Função auxiliar para verificar se um quarto está reservado no intervalo de tempo fornecido
async function isBedroomReserved(bedroomId, startDate, endDate) {
  const reservedReservation = await Reservation.findOne({
    bedroom: bedroomId,
    status: { $ne: 'Canceled' }, // Ignora reservas canceladas
    $or: [
      { startDate: { $gte: startDate, $lte: endDate } },
      { endDate: { $gte: startDate, $lte: endDate } },
      { startDate: { $lte: startDate }, endDate: { $gte: endDate } }
    ]
  });

  return !!reservedReservation; // Retorna true se o quarto estiver reservado, false se estiver disponível
}

reservationController.validateTimeInterval = (req, res) => {
  const { startDate, endDate } = req.body;

  if (startDate && endDate && new Date(startDate) < new Date(endDate)) {
    res.status(200).json({ valid: true }); // Intervalo válido
  } else {
    res.status(400).json({ error: 'Invalid time interval', valid: false }); // Intervalo inválido
  }
};

reservationController.createReservation = async (req, res) => {
  // Executa o upload dos arquivos
  upload(req, res, async (err) => {
    if (err instanceof multer.MulterError) {
      return res.status(400).json({ error: err.message });
    } else if (err) {
      return res.status(500).json({ error: err.message });
    }

    // Extrai os dados da requisição
    const {
      address,
      hotel,
      client,
      bedroom,
      startDate,
      endDate,
      petName,
      petCategory,
      petBreed,
      specialInstructions,
      pricePerDay,
      totalPrice,
      extras,
      selectedBedroomPackages,
      discount
    } = req.body;

    // Obtém os nomes dos arquivos enviados pelo Multer
    const petPhotoImage = req.files['petPhoto'] ? req.files['petPhoto'][0].filename : '';
    const vaccinationImage = req.files['vaccinationImage'] ? req.files['vaccinationImage'][0].filename : '';

    try {
      // Cria uma nova reserva com os dados fornecidos
      const newReservation = new Reservation({
        address,
        hotel,
        client,
        bedroom,
        startDate,
        endDate,
        petName,
        petCategory,
        petBreed,
        petPhoto: petPhotoImage,
        vaccination: vaccinationImage, // Salva o nome do arquivo da vacinação
        specialInstructions,
        pricePerDay,
        totalPrice,
        status:'Confirmed',
        extras,
        selectedBedroomPackages,
        discount
      });

      // Salva a nova reserva no banco de dados
      await newReservation.save();

      // Adiciona a reserva ao cliente com o ID fornecido na requisição
      const clientToUpdate = await Client.findById(client);
      if (!clientToUpdate) {
        return res.status(404).json({ error: 'Client not found' });
      }

      clientToUpdate.reservations.push(newReservation._id); // Adiciona o ID da nova reserva ao array de reservas do cliente
      await clientToUpdate.save();

      // Retorna uma resposta de sucesso com a reserva criada
      res.status(201).json({ message: 'Reservation created successfully', reservation: newReservation });
    } catch (err) {
      // Se houver um erro durante a criação da reserva, retorna um erro 500
      res.status(500).json({ error: err.message });
    }
  });
};

reservationController.ClientcreateReservation = async (req, res) => {
  // Executa o upload dos arquivos
  upload(req, res, async (err) => {
    if (err instanceof multer.MulterError) {
      return res.status(400).json({ error: err.message });
    } else if (err) {
      return res.status(500).json({ error: err.message });
    }

    // Extrai os dados da requisição
    const {
      address,
      hotel,
      client,
      bedroom,
      startDate,
      endDate,
      petName,
      petCategory,
      petBreed,
      specialInstructions,
      pricePerDay,
      totalPrice,
      extras,
      selectedBedroomPackages,
      discount
    } = req.body;

    // Obtém os nomes dos arquivos enviados pelo Multer
    const petPhotoImage = req.files['petPhoto'] ? req.files['petPhoto'][0].filename : '';
    const vaccinationImage = req.files['vaccinationImage'] ? req.files['vaccinationImage'][0].filename : '';

    try {
      // Cria uma nova reserva com os dados fornecidos
      const newReservation = new Reservation({
        address,
        hotel,
        client,
        bedroom,
        startDate,
        endDate,
        petName,
        petCategory,
        petBreed,
        petPhoto: petPhotoImage,
        vaccination: vaccinationImage, // Salva o nome do arquivo da vacinação
        specialInstructions,
        pricePerDay,
        totalPrice,
        status:'Pending',
        extras,
        selectedBedroomPackages,
        discount
      });

      // Salva a nova reserva no banco de dados
      await newReservation.save();

      // Adiciona a reserva ao cliente com o ID fornecido na requisição
      const clientToUpdate = await Client.findById(client);
      if (!clientToUpdate) {
        return res.status(404).json({ error: 'Client not found' });
      }

      clientToUpdate.reservations.push(newReservation._id); // Adiciona o ID da nova reserva ao array de reservas do cliente
      await clientToUpdate.save();

      // Retorna uma resposta de sucesso com a reserva criada
      res.status(201).json({ message: 'Reservation created successfully', reservation: newReservation });
    } catch (err) {
      // Se houver um erro durante a criação da reserva, retorna um erro 500
      res.status(500).json({ error: err.message });
    }
  });
};

reservationController.checkAvailableBedroomsExcludingReservation = async (req, res) => {
  const { startDate, endDate } = req.body;
  const hotelId = req.params.id;
  const excludeReservationId = req.params.reservationId;

  try {
    // Encontrar todos os quartos que pertencem ao hotel com o ID fornecido
    const hotel = await Hotel.findById(hotelId).populate('bedrooms'); // Popula os quartos do hotel
    if (!hotel) {
      return res.status(404).json({ error: 'Hotel not found' });
    }

    const hotelBedrooms = hotel.bedrooms;

    // Filtrar quartos que não estão reservados no intervalo de tempo fornecido
    const availableBedrooms = [];

    for (let i = 0; i < hotelBedrooms.length; i++) {
      const bedroom = hotelBedrooms[i];
      const isReserved = await isBedroomReservedExcludingReservation(bedroom._id, startDate, endDate, excludeReservationId);
      if (!isReserved) {
        availableBedrooms.push(bedroom);
      }
    }

    res.status(200).json(availableBedrooms);
  } catch (err) {
    res.status(500).json({ error: err.message });
  }
};

// Função auxiliar para verificar se um quarto está reservado no intervalo de tempo fornecido, excluindo uma reserva específica
async function isBedroomReservedExcludingReservation(bedroomId, startDate, endDate, excludeReservationId) {
  const reservedReservation = await Reservation.findOne({
    bedroom: bedroomId,
    status: { $ne: 'cancelled' }, // Ignora reservas canceladas
    _id: { $ne: excludeReservationId }, // Ignora a reserva com o ID fornecido
    $or: [
      { startDate: { $gte: startDate, $lte: endDate } },
      { endDate: { $gte: startDate, $lte: endDate } },
      { startDate: { $lte: startDate }, endDate: { $gte: endDate } }
    ]
  });

  return !!reservedReservation; // Retorna true se o quarto estiver reservado, false se estiver disponível
}

reservationController.updateReservation = async (req, res) => {
  const reservationId = req.params.id; // Obtém o ID da reserva dos parâmetros da URL

  // Executa o upload dos arquivos
  upload(req, res, async (err) => {
    if (err instanceof multer.MulterError) {
      return res.status(400).json({ error: err.message });
    } else if (err) {
      return res.status(500).json({ error: err.message });
    }

    // Extrai os dados da requisição
    const {
      address,
      hotel,
      client,
      bedroom,
      startDate,
      endDate,
      petName,
      petCategory,
      petBreed,
      specialInstructions,
      status,
      pricePerDay,
      totalPrice,
      extras,
      selectedBedroomPackages,
      discount,
    } = req.body;

    // Obtém os nomes dos arquivos enviados pelo Multer
    const petPhotoImage = req.files['petPhoto'] ? req.files['petPhoto'][0].filename : null;
    const vaccinationImage = req.files['vaccinationImage'] ? req.files['vaccinationImage'][0].filename : null;

    // Cria um objeto com os campos a serem atualizados
    const updateFields = {
      address,
      hotel,
      client,
      bedroom,
      startDate,
      endDate,
      petName,
      petCategory,
      petBreed,
      specialInstructions,
      status,
      pricePerDay,
      totalPrice,
      extras,
      selectedBedroomPackages,
      discount,
    };

    // Condicionalmente adiciona os campos de imagem se eles estiverem presentes
    if (petPhotoImage) updateFields.petPhoto = petPhotoImage;
    if (vaccinationImage) updateFields.vaccination = vaccinationImage;

    try {
      // Encontra a reserva pelo ID e atualiza com os novos dados
      const updatedReservation = await Reservation.findByIdAndUpdate(
        reservationId,
        updateFields,
        { new: true, runValidators: true } // Retorna o documento atualizado e executa os validadores do modelo
      );

      if (!updatedReservation) {
        return res.status(404).json({ error: 'Reservation not found' });
      }

      // Retorna a reserva atualizada
      res.status(200).json({ message: 'Reservation updated successfully', reservation: updatedReservation });
    } catch (err) {
      res.status(500).json({ error: err.message });
    }
  });
};




module.exports = reservationController;
