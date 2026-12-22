const fs = require("fs");
const path = require("path");

const entities = [
  { model: "rubric",        file: "rubric",        route: "rubrics",        label: "Rubric" },
  { model: "publisher",     file: "publisher",     route: "publishers",     label: "Publisher" },
  { model: "author",        file: "author",        route: "authors",        label: "Author" },
  { model: "book",          file: "book",          route: "books",          label: "Book" },
  { model: "authorship",    file: "authorship",    route: "authorships",    label: "Authorship" },
  { model: "priceList",     file: "pricelist",     route: "pricelists",     label: "PriceList" },
  { model: "bookPriceList", file: "bookpricelist", route: "bookpricelists", label: "BookPriceList" },
  { model: "customer",      file: "customer",      route: "customers",      label: "Customer" },
  { model: "employee",      file: "employee",      route: "employees",      label: "Employee" },
  { model: "sale",          file: "sale",          route: "sales",          label: "Sale" },
  { model: "bookSale",      file: "booksale",      route: "booksales",      label: "BookSale" },
  { model: "payment",       file: "payment",       route: "payments",       label: "Payment" },
  { model: "issue",         file: "issue",         route: "issues",         label: "Issue" }
];

const controllersDir = path.join(__dirname, "app", "controllers");
const routesDir = path.join(__dirname, "app", "routes");

if (!fs.existsSync(controllersDir)) fs.mkdirSync(controllersDir, { recursive: true });
if (!fs.existsSync(routesDir)) fs.mkdirSync(routesDir, { recursive: true });

const controllerTemplate = (model, label) => `const db = require("../models");
const Entity = db.${model};
const Op = db.Sequelize.Op;

// Create and Save a new ${label}
exports.create = (req, res) => {
  if (!req.body || Object.keys(req.body).length === 0) {
    res.status(400).send({
      message: "Content can not be empty!"
    });
    return;
  }

  Entity.create(req.body)
    .then(data => {
      res.send(data);
    })
    .catch(err => {
      res.status(500).send({
        message: err.message || "Some error occurred while creating the ${label}."
      });
    });
};

// Retrieve all ${label} from the database.
exports.findAll = (req, res) => {
  const name = req.query.name;
  var condition = (name && Entity.rawAttributes.name)
    ? { name: { [Op.iLike]: \`%\${name}%\` } }
    : null;

  Entity.findAll({ where: condition })
    .then(data => {
      res.send(data);
    })
    .catch(err => {
      res.status(500).send({
        message: err.message || "Some error occurred while retrieving ${label}."
      });
    });
};

// Find a single ${label} with an id
exports.findOne = (req, res) => {
  const id = req.params.id;

  Entity.findByPk(id)
    .then(data => {
      if (data) {
        res.send(data);
      } else {
        res.status(404).send({
          message: \`Cannot find ${label} with id=\${id}.\`
        });
      }
    })
    .catch(err => {
      res.status(500).send({
        message: "Error retrieving ${label} with id=" + id
      });
    });
};

// Update a ${label} by the id in the request
exports.update = (req, res) => {
  const id = req.params.id;

  Entity.update(req.body, {
    where: { id: id }
  })
    .then(num => {
      if (num == 1) {
        res.send({
          message: "${label} was updated successfully."
        });
      } else {
        res.send({
          message: \`Cannot update ${label} with id=\${id}. Maybe ${label} was not found or req.body is empty!\`
        });
      }
    })
    .catch(err => {
      res.status(500).send({
        message: "Error updating ${label} with id=" + id
      });
    });
};

// Delete a ${label} with the specified id in the request
exports.delete = (req, res) => {
  const id = req.params.id;

  Entity.destroy({
    where: { id: id }
  })
    .then(num => {
      if (num == 1) {
        res.send({
          message: "${label} was deleted successfully!"
        });
      } else {
        res.send({
          message: \`Cannot delete ${label} with id=\${id}. Maybe ${label} was not found!\`
        });
      }
    })
    .catch(err => {
      res.status(500).send({
        message: "Could not delete ${label} with id=" + id
      });
    });
};

// Delete all ${label} from the database.
exports.deleteAll = (req, res) => {
  Entity.destroy({
    where: {},
    truncate: false
  })
    .then(nums => {
      res.send({ message: \`\${nums} ${label} were deleted successfully!\` });
    })
    .catch(err => {
      res.status(500).send({
        message: err.message || "Some error occurred while removing all ${label}."
      });
    });
};
`;

const routeTemplate = (file, route, label) => `module.exports = app => {
  const controller = require("../controllers/${file}.controller.js");

  var router = require("express").Router();

  // Create a new ${label}
  router.post("/", controller.create);

  // Retrieve all ${label}
  router.get("/", controller.findAll);

  // Retrieve a single ${label} with id
  router.get("/:id", controller.findOne);

  // Update a ${label} with id
  router.put("/:id", controller.update);

  // Delete a ${label} with id
  router.delete("/:id", controller.delete);

  // Delete all ${label}
  router.delete("/", controller.deleteAll);

  app.use('/api/${route}', router);
  console.log('router for /api/${route} initialized');
};
`;

entities.forEach(e => {
  fs.writeFileSync(path.join(controllersDir, `${e.file}.controller.js`), controllerTemplate(e.model, e.label), "utf8");
  fs.writeFileSync(path.join(routesDir, `${e.file}.routes.js`), routeTemplate(e.file, e.route, e.label), "utf8");
  console.log(`Generated: ${e.file}.controller.js + ${e.file}.routes.js`);
});

console.log("Done! 13 controllers and 13 routes created.");