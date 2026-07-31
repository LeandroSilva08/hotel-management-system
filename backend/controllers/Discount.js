const Discount = require('../models/Discount');
const Reservation = require('../models/Reservation');
const Client = require('../models/Client');

let discountController = {};

discountController.createAutomaticDiscount = async (req, res) => {
  const reservationId = req.params.id;

  try {
    // Encontrar a reserva pelo ID
    const reservation = await Reservation.findById(reservationId);
    
    if (!reservation) {
      return res.status(404).json({ message: 'Reservation not found' });
    }

    // Encontrar o cliente pelo ID e carregar as reservas associadas
    const clientId = reservation.clientId; // Supondo que o ID do cliente está na reserva
    const client = await Client.findById(clientId).populate('reservations');

    if (!client) {
      return res.status(404).json({ message: 'Client not found' });
    }

    // Contar o número de reservas pagas (Paid)
    const paidReservationsCount = client.reservations.filter(res => res.status === 'Paid').length;

    // Verificar se o número de reservas pagas é múltiplo de 10
    if (paidReservationsCount % 10 === 0 && paidReservationsCount > 0) {
      // Gerar um código de desconto único
      const codigoDesconto = discountController.generateDiscountCode();

      // Criar um novo desconto automático
      const newDiscount = new Discount({
        codigoDesconto,
        valorDesconto: 10, // Exemplo de valor de desconto
        used: false // Por padrão, o desconto não foi utilizado
      });

      // Salvar o desconto
      const savedDiscount = await newDiscount.save();

      // Adicionar o desconto ao cliente
      client.discounts.push(savedDiscount._id);
      await client.save();

      return res.status(200).json(savedDiscount); // Retornar o desconto criado
    }

    return res.status(200).json({ message: 'No discount created' }); // Caso não seja múltiplo de 10

  } catch (err) {
    console.error(err.message);
    return res.status(500).json({ message: 'Internal Server Error' });
  }
};

// Função para gerar um código de desconto único (exemplo simples)
discountController.generateDiscountCode = () => {
  // Aqui você pode implementar a lógica para gerar um código de desconto único
  // Por exemplo, pode usar um gerador de IDs único ou algum algoritmo específico
  return 'DESC' + Math.random().toString(36).substr(2, 9); // Exemplo simples usando parte de um UUID
};

// Função para marcar um desconto como utilizado
discountController.markDiscountAsUsed = async (req, res) => {
  try {
    const discountId  = req.params.id;

    // Verificar se o discountId é válido
    if (!discountId || !Discount.isValidObjectId(discountId)) {
      return res.status(400).json({ error: 'Invalid discount ID' });
    }

    // Encontrar o desconto pelo ID e atualizar o campo used para true
    const discount = await Discount.findByIdAndUpdate(discountId, { used: true }, { new: true });

    if (!discount) {
      return res.status(404).json({ error: 'Discount not found' });
    }

    res.status(200).json(discount);
  } catch (err) {
    res.status(500).json({ error: err.message });
  }
};

discountController.getDiscount = async (req, res) => {
  const id = req.params.id;

  try {
    // Encontrar o desconto pelo código de desconto fornecido
    const discount = await Discount.findById(id);

    if (!discount) {
      return res.status(404).json({ message: 'Discount not found' });
    }

    res.status(200).json(discount);
  } catch (err) {
    console.error(err.message);
    res.status(500).json({ message: 'Internal Server Error' });
  }
};

discountController.getClientDiscounts = async (req, res) => {

  try {
    const clientId = req.params.clientId;

    Client.findById(clientId)
        .populate('discounts')
        .populate('reservations') // Populate nos campos 'discounts' e 'reservations'
        .then(result => {
            if (result) {
                res.status(200).json(result.discounts);
            } else {
                res.status(404).json({ error: 'Cliente não encontrado' });
            }
        })
        .catch(err => {
            console.error(err);
            res.status(500).json({ error: 'Erro ao obter cliente' });
        });
  } catch (err) {
    console.error(err.message);
    res.status(500).json({ message: 'Internal Server Error' });
  }
};


module.exports = discountController;
