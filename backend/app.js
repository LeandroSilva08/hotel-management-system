var createError = require("http-errors");
var express = require("express");
var path = require("path");
const mongoose = require("mongoose");
const cookieParser = require("cookie-parser");
var logger = require("morgan");
var swaggerUI = require('swagger-ui-express');
var swaggerDocument = require('./swagger.json');
const cors = require("cors");

var indexRouter = require("./routes/index");
var authRouter = require("./routes/auth");
var userRouter = require("./routes/employee");
var bedroomRouter = require("./routes/bedrooms");
var reservationRouter = require("./routes/reservation");
var extraRouter = require("./routes/extra");
var hotelRouter = require("./routes/hotel");
var roomFeaturesRouter = require("./routes/roomFeatures");
var packageRouter = require("./routes/package");
var dashboardRouter = require("./routes/dashboard");
var discountRouter = require("./routes/discount");
var clientRouter = require("./routes/client");

// Conexão com o banco de dados
const uri = "mongodb://localhost:27017/PAW";
mongoose.connect(uri).then((res) => {
  console.log("Conectado ao banco de dados!");
  console.log("http://localhost:3000");
});

var app = express();

// Configuração do mecanismo de visualização
app.set("views", path.join(__dirname, "views"));
app.set("view engine", "ejs");


const corsOptions = {
  origin: 'http://localhost:4200', // URL do frontend
  credentials: true, // Permite credenciais (cookies)
};
app.use(cors(corsOptions));
app.use(cookieParser());
app.use(logger("dev"));
app.use(express.json());
app.use(express.urlencoded({ extended: false }));
// Configuração para servir arquivos estáticos com prefixo '/public/images/'
app.use('/public/images/', express.static(path.join(__dirname, 'public', 'images')));

// Definição de rotas
app.use("/api-docs", swaggerUI.serve, swaggerUI.setup(swaggerDocument));

app.use("/", indexRouter);
app.use("/auth", authRouter);
app.use("/employees", userRouter);
app.use('/clients', clientRouter);
app.use("/bedrooms", bedroomRouter);
app.use("/reservations", reservationRouter);
app.use("/extras", extraRouter);
app.use("/hotels", hotelRouter);
app.use("/roomFeatures", roomFeaturesRouter);
app.use("/packages", packageRouter);
app.use("/dashboard", dashboardRouter);
app.use("/discounts", discountRouter);

// Captura de erro 404 e encaminhamento para o manipulador de erros
app.use(function (req, res, next) {
  next(createError(404));
});

// Manipulador de erros
app.use(function (err, req, res, next) {
  // Definição de variáveis locais, fornecendo erro apenas em ambiente de desenvolvimento
  res.locals.message = err.message;
  res.locals.error = req.app.get("env") === "development" ? err : {};

  // Renderização da página de erro
  res.status(err.status || 500);
  res.render("error", { title: "404" });
});

module.exports = app;
