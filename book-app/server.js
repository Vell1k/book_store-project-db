const swaggerUi = require('swagger-ui-express');
const swaggerJsDoc = require('swagger-jsdoc');
require("dotenv").config();
const express = require("express");
const cors = require("cors");
const app = express();

var corsOptions = {
    origin: "http://localhost:8081"
};

app.use(cors(corsOptions));
app.use(express.json());
app.use(express.urlencoded({ extended: true }));

const db = require("./app/models");

db.sequelize.sync()
    .then(() => {
        console.log("Synced db.");
    })
    .catch((err) => {
        console.log("Failed to sync db: " + err.message);
    });

app.get("/", (req, res) => {
    res.json({ message: "Welcome to book application." });
});

const PORT = process.env.NODE_DOCKER_PORT || 8080;

// Swagger setup
const swaggerOptions = {
  swaggerDefinition: {
    openapi: '3.0.0',
    info: {
      title: 'Book-APP API',
      version: '1.0.0',
      description: 'API documentation for book-project',
    },
    servers: [
      {
        url: 'http://localhost:6868',
      },
    ],
  },
  apis: ['./app/routes/*.routes.js'], // файлы с аннотациями
};

const swaggerDocs = swaggerJsDoc(swaggerOptions);
app.use('/api-docs', swaggerUi.serve, swaggerUi.setup(swaggerDocs));

require("./app/routes/goodsgroup.routes")(app);
require("./app/routes/rubric.routes")(app);
require("./app/routes/publisher.routes")(app);
require("./app/routes/author.routes")(app);
require("./app/routes/book.routes")(app);
require("./app/routes/authorship.routes")(app);
require("./app/routes/pricelist.routes")(app);
require("./app/routes/bookpricelist.routes")(app);
require("./app/routes/customer.routes")(app);
require("./app/routes/employee.routes")(app);
require("./app/routes/sale.routes")(app);
require("./app/routes/booksale.routes")(app);
require("./app/routes/payment.routes")(app);
require("./app/routes/issue.routes")(app);
require("./app/routes/report.routes")(app);
app.listen(PORT, () => {
    console.log(`Server is running on port ${PORT}.`);
});