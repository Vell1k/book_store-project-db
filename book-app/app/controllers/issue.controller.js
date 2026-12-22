const db = require("../models");
const Entity = db.issue;
const Op = db.Sequelize.Op;

// Create and Save a new Issue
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
        message: err.message || "Some error occurred while creating the Issue."
      });
    });
};

// Retrieve all Issue from the database.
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
        message: err.message || "Some error occurred while retrieving Issue."
      });
    });
};

// Find a single Issue with an id
exports.findOne = (req, res) => {
  const id = req.params.id;

  Entity.findByPk(id)
    .then(data => {
      if (data) {
        res.send(data);
      } else {
        res.status(404).send({
          message: `Cannot find Issue with id=${id}.`
        });
      }
    })
    .catch(err => {
      res.status(500).send({
        message: "Error retrieving Issue with id=" + id
      });
    });
};

// Update a Issue by the id in the request
exports.update = (req, res) => {
  const id = req.params.id;

  Entity.update(req.body, {
    where: { id: id }
  })
    .then(num => {
      if (num == 1) {
        res.send({
          message: "Issue was updated successfully."
        });
      } else {
        res.send({
          message: `Cannot update Issue with id=${id}. Maybe Issue was not found or req.body is empty!`
        });
      }
    })
    .catch(err => {
      res.status(500).send({
        message: "Error updating Issue with id=" + id
      });
    });
};

// Delete a Issue with the specified id in the request
exports.delete = (req, res) => {
  const id = req.params.id;

  Entity.destroy({
    where: { id: id }
  })
    .then(num => {
      if (num == 1) {
        res.send({
          message: "Issue was deleted successfully!"
        });
      } else {
        res.send({
          message: `Cannot delete Issue with id=${id}. Maybe Issue was not found!`
        });
      }
    })
    .catch(err => {
      res.status(500).send({
        message: "Could not delete Issue with id=" + id
      });
    });
};

// Delete all Issue from the database.
exports.deleteAll = (req, res) => {
  Entity.destroy({
    where: {},
    truncate: false
  })
    .then(nums => {
      res.send({ message: `${nums} Issue were deleted successfully!` });
    })
    .catch(err => {
      res.status(500).send({
        message: err.message || "Some error occurred while removing all Issue."
      });
    });
};
