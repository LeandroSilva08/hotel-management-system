const mongoose = require("mongoose");
const Employee = require("../models/Employee");
const Client = require("../models/Client");
const bcrypt = require("bcrypt");
const jwt = require("jsonwebtoken");
const conf = require("../jwt_secret/config");

const maxAge = 3 * 24 * 60 * 60; // Example maxAge, adjust as necessary

// Helper function to create a token
const createToken = (id, isAdmin, userType) => {
  return jwt.sign({ id, isAdmin, userType }, conf.secret, {
    expiresIn: maxAge,
  });
};

// Controller object to hold all controller functions
const authController = {};

// Login function for Employee
authController.loginEmployee = async function (req, res) {
  try {
    const { email, password } = req.body;
    console.log('Provided password:', password);
    const employee = await Employee.findOne({ email });
    if (!employee) {
      console.log('No employee found with email:', email);
      return res.status(404).send("No employee found.");
    }

    console.log('Stored hashed password for employee:', employee.password);

    // Use await to properly compare passwords
    const passwordIsValid = await bcrypt.compare(password, employee.password);
    console.log('Password comparison result for employee:', passwordIsValid);
    if (!passwordIsValid) return res.status(401).send({ auth: false, token: null });

    if (!employee.active) {
      console.log("Employee is not active");
      return res.status(401).send("Employee is not active."); // Return a response indicating inactive employee
    }

    const token = createToken(employee._id, employee.admin, "employee");

    res.cookie("jwt", token, { httpOnly: true, maxAge: maxAge * 1000 });
    res.status(200).send({
      auth: true,
      token,
      userType: "employee",
      userId: employee._id,
    });
  } catch (err) {
    console.error("Error on the server:", err);
    res.status(500).send("Error on the server.");
  }
};

// Register function for Employee
authController.registerEmployee = async function (req, res) {
  try {
    const { username, email, password } = req.body;
    console.log('Provided password for hashing:', password);
    const existingEmployee = await Employee.findOne({ email });
    if (existingEmployee) return res.status(400).send("Email already exists.");

    const employeesCount = await Employee.countDocuments();
    const isAdmin = employeesCount === 0;

    const hashedPassword = await bcrypt.hash(password, 10);
    console.log('Hashed password:', hashedPassword);

    const newEmployee = new Employee({
      username,
      email,
      password: await bcrypt.hash(password, 10),
      admin: isAdmin,
    });
    const savedEmployee = await newEmployee.save();
    console.log('Saved employee:', savedEmployee);

    const token = createToken(newEmployee._id, newEmployee.admin, "employee");

    res.cookie("jwt", token, { httpOnly: true, maxAge: maxAge * 1000 });
    res.status(201).send({
      auth: true,
      token,
      userType: "employee",
      userId: newEmployee._id,
      admin: newEmployee.admin,
    });
  } catch (err) {
    console.error("Error on the server:", err);
    res.status(500).send("Error on the server.");
  }
};

authController.registerEmployeeWhileLoggedIn = async function (req, res) {
  try {
    const { username, email, password } = req.body;
    console.log('Provided password for hashing:', password);
    const existingEmployee = await Employee.findOne({ email });
    if (existingEmployee) return res.status(400).send("Email already exists.");

    const employeesCount = await Employee.countDocuments();
    const isAdmin = employeesCount === 0;

    const hashedPassword = await bcrypt.hash(password, 10);
    console.log('Hashed password:', hashedPassword);

    const newEmployee = new Employee({
      username,
      email,
      password: await bcrypt.hash(password, 10),
      admin: isAdmin,
    });
    const savedEmployee = await newEmployee.save();
    console.log('Saved employee:', savedEmployee);
    
    res.status(201).send({
      auth: true,
      userType: "employee",
      userId: newEmployee._id,
      admin: newEmployee.admin,
    });
  } catch (err) {
    console.error("Error on the server:", err);
    res.status(500).send("Error on the server.");
  }
};

// Logout function for Employee
authController.logoutEmployee = async function (req, res) {
  try {
    res.cookie("jwt", "", { maxAge: 1 });
    res.status(200).json({ message: "Logout successful" });
  } catch (err) {
    console.error("Error on the server:", err);
    res.status(500).send("Error on the server.");
  }
};

// Login function for Client
authController.loginClient = async function (req, res) {
  try {
    const { email, password } = req.body;
    console.log('Provided password:', password);
    const client = await Client.findOne({ email });
    if (!client){
      console.log('No client found with email:', email);
      return res.status(404).send("No client found.");
    }

    console.log('Stored hashed password for client:', client.password);

    // Use await to properly compare passwords
    const passwordIsValid = await bcrypt.compare(password, client.password);
    console.log('Password comparison result for client:', passwordIsValid);
    if (!passwordIsValid) return res.status(401).send({ auth: false, token: null });

    if (!client.active) {
      console.log("Client is not active");
      return res.status(401).send("Client is not active."); // Return a response indicating inactive employee
    }

    const token = createToken(client._id, false, "client"); // For clients, isAdmin is false

    res.cookie("jwt", token, { httpOnly: true, maxAge: maxAge * 1000 });
    res.status(200).send({
      auth: true,
      token,
      userType: "client",
      userId: client._id,
    });
  } catch (err) {
    console.error("Error on the server:", err);
    res.status(500).send("Error on the server.");
  }
};

// Register function for Client
authController.registerClient = async function (req, res) {
  try {
    const { name, email, phone, password, address } = req.body;

    // Verificar se o email já está em uso
    const existingClient = await Client.findOne({ email });
    if (existingClient) {
      return res.status(400).send("Email already exists.");
    }

    console.log('Provided password for hashing:', password);

    // Hash da senha
    const hashedPassword = await bcrypt.hash(password, 10);
    console.log('Hashed password:', hashedPassword);

    // Criar novo cliente com dados fornecidos
    const newClient = new Client({
      name,
      email,
      phone,
      password: await bcrypt.hash(password, 10),
      address: {
        country: address.country,
        city: address.city,
        street: address.street,
        postalCode: address.postalCode
      }
    });

    // Salvar o novo cliente no banco de dados
    const savedClient = await newClient.save();
    console.log('Saved client:', savedClient);

    // Criar token para o novo cliente
    const token = createToken(newClient._id, false, "client");

    // Configurar cookie JWT
    res.cookie("jwt", token, { httpOnly: true, maxAge: maxAge * 1000 });

    // Responder com status 201 e dados do cliente
    res.status(201).send({
      auth: true,
      token,
      userType: "client",
      userId: newClient._id,
    });
  } catch (err) {
    console.error("Error on the server:", err);
    res.status(500).send("Error on the server.");
  }
};

// Register function for Client
authController.registerClientAdmin = async function (req, res) {
  try {
    const { name, email, phone, password, address } = req.body;

    // Verificar se o email já está em uso
    const existingClient = await Client.findOne({ email });
    if (existingClient) {
      return res.status(400).send("Email already exists.");
    }

    console.log('Provided password for hashing:', password);

    // Hash da senha
    const hashedPassword = await bcrypt.hash(password, 10);
    console.log('Hashed password:', hashedPassword);

    // Criar novo cliente com dados fornecidos
    const newClient = new Client({
      name,
      email,
      phone,
      password: await bcrypt.hash(password, 10),
      address: {
        country: address.country,
        city: address.city,
        street: address.street,
        postalCode: address.postalCode
      }
    });

    // Salvar o novo cliente no banco de dados
    const savedClient = await newClient.save();
    console.log('Saved client:', savedClient);


    // Responder com status 201 e dados do cliente
    res.status(201).send({
      auth: true,
      userType: "client",
      userId: newClient._id,
    });
  } catch (err) {
    console.error("Error on the server:", err);
    res.status(500).send("Error on the server.");
  }
};

// Logout function for Client
authController.logoutClient = async function (req, res) {
  try {
    res.cookie("jwt", "", { maxAge: 1 });
    res.status(200).json({ message: "Logout successful" });
  } catch (err) {
    console.error("Error on the server:", err);
    res.status(500).send("Error on the server.");
  }
};

// Middleware to verify token
const verifyToken = function (req, res, next) {
  const token = req.cookies.jwt;
  if (!token) return res.status(403).send({ auth: false, message: "No token provided." });

  jwt.verify(token, conf.secret, function (err, decoded) {
    if (err) return res.status(500).send({ auth: false, message: "Failed to authenticate token." });
    req.userId = decoded.id;
    req.userType = decoded.userType;
    req.admin = decoded.admin;
    next();
  });
};

// Middleware to require authentication
const requireAuth = (req, res, next) => {
  const token = req.cookies.jwt;
  if (token) {
    jwt.verify(token, conf.secret, (err, decodedToken) => {
      if (err) {
        return res.status(401).json({ error: 'Unauthorized access' });
      }
      req.userId = decodedToken.id;
      req.userType = decodedToken.userType;
      next();
    });
  } else {
    return res.status(401).json({ error: 'Unauthorized access' });
  }
};

// Middleware to require admin access
const requireAdmin = (req, res, next) => {
  const token = req.cookies.jwt;

  if (token) {
    jwt.verify(token, conf.secret, (err, decodedToken) => {
      if (err) {
        console.error("Token verification error:", err);
        return res.status(401).json({ error: "Unauthorized access, please log in." });
      }
      // Check if the user is an admin
      if (decodedToken.isAdmin === true) {
        next();
      } else {
        return res.status(403).json({ error: "Admin access required." });
      }
    });
  } else {
    return res.status(401).json({ error: "Unauthorized access, please log in." });
  }
};

// Middleware to prevent double login
const doubleLoginPrevention = (req, res, next) => {
  const token = req.cookies.jwt;

  if (token) {
    jwt.verify(token, conf.secret, (err, decodedToken) => {
      if (err) {
        return next();
      }
      return res.status(200).json({ message: "Already logged in", userType: decodedToken.userType });
    });
  } else {
    next();
  }
};

module.exports = { authController, doubleLoginPrevention, requireAuth, requireAdmin };
