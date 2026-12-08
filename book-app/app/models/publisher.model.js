module.exports = (sequelize, Sequelize) => {
  const Publisher = sequelize.define("publisher", {
    name: { type: Sequelize.STRING },
    city: { type: Sequelize.STRING },
    contacts: { type: Sequelize.STRING }
  });
  return Publisher;
};