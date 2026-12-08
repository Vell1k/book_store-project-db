module.exports = (sequelize, Sequelize) => {
  const Customer = sequelize.define("customer", {
    firstName: { type: Sequelize.STRING },
    lastName: { type: Sequelize.STRING },
    cardNumber: { type: Sequelize.STRING },
    discount: { type: Sequelize.DECIMAL(5, 2) },
    phone: { type: Sequelize.STRING }
  });
  return Customer;
};