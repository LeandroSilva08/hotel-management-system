const Employee = require("../models/Employee"); // Importe o modelo Employee

let employeeController = {};

/* Obter todos os funcionários */
employeeController.employees_get = (req, res) => {
  Employee.find()
    .then((result) => {
      res.status(200).json(result);
    })
    .catch((err) => {
      console.log(err);
      res.status(500).json({ error: "Erro ao obter funcionários" });
    });
};

employeeController.status = (req, res) => {
  const id = req.params.id;

  Employee.findById(id)
    .then((employee) => {
      if (!employee) {
        return res.status(404).json({ error: "Funcionário não encontrado" });
      }

      // Alterna o estado de ativo para inativo e vice-versa
      employee.active = !employee.active;

      employee.save() 
        .then((updatedEmployee) => {
          res.status(200).json({ message: "Estado do funcionário atualizado com sucesso", employee: updatedEmployee });
        })
        .catch((err) => {
          console.error(err);
          res.status(500).json({ error: "Erro ao atualizar estado do funcionário" });
        });
    })
    .catch((err) => {
      console.error(err);
      res.status(500).json({ error: "Erro ao buscar funcionário" });
    });
};

/* Obter funcionário por ID para edição */
employeeController.get = (req, res) => {
  const id = req.params.id;

  Employee.findById(id)
    .then((result) => {
      if (result) {
        res.status(200).json(result);
      } else {
        res.status(404).json({ error: "Funcionário não encontrado" });
      }
    })
    .catch((err) => {
      console.log(err);
      res.status(500).json({ error: "Erro ao obter funcionário" });
    });
};

employeeController.profile_get = (req, res) => {
  const userId = req.params.id; // Obtém o ID do usuário logado do middleware requireAuth

  Employee.findById(userId)
    .then((result) => {
      if (result) {
        res.status(200).json(result);
      } else {
        res.status(404).json({ error: "Perfil do usuário não encontrado" });
      }
    })
    .catch((err) => {
      console.log(err);
      res.status(500).json({ error: "Erro ao obter o perfil do usuário" });
    });
};

employeeController.profile_update_post = (req, res) => {
  const userId = req.params.id; // Obtém o ID do usuário logado do middleware requireAuth

  Employee.findByIdAndUpdate(userId, req.body, { new: true })
    .then((result) => {
      if (result) {
        res.status(200).json({ message: "Perfil atualizado com sucesso", employee: result });
      } else {
        res.status(404).json({ error: "Perfil do usuário não encontrado" });
      }
    })
    .catch((err) => {
      console.log(err);
      res.status(500).json({ error: "Erro ao atualizar o perfil do usuário" });
    });
};

/* Atualizar funcionário por ID */
employeeController.edit_post = (req, res) => {
  const id = req.params.id;

  Employee.findByIdAndUpdate(id, req.body, { new: true })
    .then((result) => {
      res.status(200).json(result);
    })
    .catch((err) => {
      console.log(err);
      res.status(500).json({ error: "Erro ao atualizar funcionário" });
    });
};
module.exports = employeeController;
