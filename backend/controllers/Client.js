const Client = require('../models/Client');

let clientsController = {};

/* Obter todos os clientes */
clientsController.clients_get = (req, res) => {
    Client.find()
    .populate('discounts')
    .populate('reservations') // Populate nos campos 'discounts' e 'reservations'
        .then(result => {
            res.status(200).json(result);
        })
        .catch(err => {
            console.error(err);
            res.status(500).json({ error: 'Erro ao obter clientes' });
        });
};

/* Obter cliente por ID */
clientsController.client_get = (req, res) => {
    const id = req.params.id;

    Client.findById(id)
        .populate('discounts')
        .populate('reservations') // Populate nos campos 'discounts' e 'reservations'
        .then(result => {
            if (result) {
                res.status(200).json(result);
            } else {
                res.status(404).json({ error: 'Cliente não encontrado' });
            }
        })
        .catch(err => {
            console.error(err);
            res.status(500).json({ error: 'Erro ao obter cliente' });
        });
};

clientsController.calculateStats = async (req, res) => {
    const clientId = req.params.id;
  
    try {
      // Buscar o cliente pelo ID e popular as reservas e descontos
      const client = await Client.findById(clientId)
        .populate('discounts')
        .populate('reservations');
  
      if (!client) {
        return res.status(404).json({ error: 'Cliente não encontrado' });
      }
  
      // Calcular total de reservas feitas
      const totalReservations = client.reservations.length;
  
      // Calcular total gasto (somar totalPrice das reservas com status diferente de pending e canceled)
      let totalSpent = 0;
      client.reservations.forEach(reservation => {
        if (reservation.status !== 'Pending' && reservation.status !== 'Canceled') {
          totalSpent += reservation.totalPrice;
        }
      });
  
      // Calcular total economizado (somar valor dos descontos aplicados ao cliente)
      let totalSaved = 0;
      client.discounts.forEach(discount => {
        if (discount.used===true) {
        totalSaved += discount.value;
        }
      });
  
      res.status(200).json({
        totalReservations,
        totalSpent,
        totalSaved
      });
  
    } catch (err) {
      console.error(err);
      res.status(500).json({ error: 'Erro ao calcular estatísticas do cliente' });
    }
  };

/* Atualizar cliente por ID - GET (para obter os dados antes de editar, normalmente não usado em API REST) */
clientsController.update_get = (req, res) => {
    const id = req.params.id;

    Client.findById(id)
        .then(result => {
            if (result) {
                res.status(200).json(result);
            } else {
                res.status(404).json({ error: 'Cliente não encontrado' });
            }
        })
        .catch(err => {
            console.log(err);
            res.status(500).json({ error: 'Erro ao obter cliente' });
        });
};

/* Atualizar cliente por ID - POST */
clientsController.update_post = (req, res) => {
    const id = req.params.id;

    Client.findByIdAndUpdate(id, req.body, { new: true })
        .then(result => {
            if (result) {
                res.status(200).json(result);
            } else {
                res.status(404).json({ error: 'Cliente não encontrado' });
            }
        })
        .catch(err => {
            console.log(err);
            res.status(500).json({ error: 'Erro ao atualizar cliente' });
        });
};

/* Criar novo cliente - GET (para obter o formulário de criação, normalmente não usado em API REST) */
clientsController.create_get = (req, res) => {
    res.status(200).json({ message: 'Endpoint para obter o formulário de criação de cliente' });
};

/* Criar novo cliente - POST */
clientsController.create_post = (req, res) => {
    const { name, email, phone, password, address } = req.body;

    const client = new Client({ name, email, phone, password, address });

    client.save()
        .then(result => {
            res.status(201).json(result);
        })
        .catch(err => {
            console.log(err);
            res.status(400).json({ error: 'Erro ao criar cliente' });
        });
};

clientsController.status = (req, res) => {
    const id = req.params.id;
  
    Client.findById(id)
      .then((client) => {
        if (!client) {
          return res.status(404).json({ error: "Cliente não encontrado" });
        }
  
        // Alterna o estado de ativo para inativo e vice-versa
        client.active = !client.active;
  
        client.save() 
          .then((updatedClient) => {
            res.status(200).json({ message: "Estado do cliente atualizado com sucesso", client: updatedClient });
          })
          .catch((err) => {
            console.error(err);
            res.status(500).json({ error: "Erro ao atualizar estado do cliente" });
          });
      })
      .catch((err) => {
        console.error(err);
        res.status(500).json({ error: "Erro ao buscar cliente" });
      });
  };

module.exports = clientsController;
