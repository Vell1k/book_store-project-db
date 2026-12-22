const db = require("../models");
const Entity = db.priceList;
const Op = db.Sequelize.Op;

// Create and Save a new PriceList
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
        message: err.message || "Some error occurred while creating the PriceList."
      });
    });
};

// Retrieve all PriceList from the database.
exports.findAll = (req, res) => {
  const name = req.query.name;
  var condition = (name && Entity.rawAttributes.name)
    ? { name: { [Op.iLike]: `%${name}%` } }
    : null;

  Entity.findAll({ where: condition })
    .then(data => {
      res.send(data);
    })
    .catch(err => {
      res.status(500).send({
        message: err.message || "Some error occurred while retrieving PriceList."
      });
    });
};

// Find a single PriceList with an id
exports.findOne = (req, res) => {
  const id = req.params.id;

  Entity.findByPk(id)
    .then(data => {
      if (data) {
        res.send(data);
      } else {
        res.status(404).send({
          message: `Cannot find PriceList with id=${id}.`
        });
      }
    })
    .catch(err => {
      res.status(500).send({
        message: "Error retrieving PriceList with id=" + id
      });
    });
};

// Update a PriceList by the id in the request
exports.update = (req, res) => {
  const id = req.params.id;

  Entity.update(req.body, {
    where: { id: id }
  })
    .then(num => {
      if (num == 1) {
        res.send({
          message: "PriceList was updated successfully."
        });
      } else {
        res.send({
          message: `Cannot update PriceList with id=${id}. Maybe PriceList was not found or req.body is empty!`
        });
      }
    })
    .catch(err => {
      res.status(500).send({
        message: "Error updating PriceList with id=" + id
      });
    });
};

// Delete a PriceList with the specified id in the request
exports.delete = (req, res) => {
  const id = req.params.id;

  Entity.destroy({
    where: { id: id }
  })
    .then(num => {
      if (num == 1) {
        res.send({
          message: "PriceList was deleted successfully!"
        });
      } else {
        res.send({
          message: `Cannot delete PriceList with id=${id}. Maybe PriceList was not found!`
        });
      }
    })
    .catch(err => {
      res.status(500).send({
        message: "Could not delete PriceList with id=" + id
      });
    });
};

// Delete all PriceList from the database.
exports.deleteAll = (req, res) => {
  Entity.destroy({
    where: {},
    truncate: false
  })
    .then(nums => {
      res.send({ message: `${nums} PriceList were deleted successfully!` });
    })
    .catch(err => {
      res.status(500).send({
        message: err.message || "Some error occurred while removing all PriceList."
      });
    });
};
