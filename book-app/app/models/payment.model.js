module.exports = (sequelize, Sequelize) => {
  const Payment = sequelize.define("payment", {
    saleId: { type: Sequelize.INTEGER },
    receiptNumber: { type: Sequelize.STRING },
    cashierId: { type: Sequelize.INTEGER },
    paymentTime: { type: Sequelize.DATE }
  });
  return Payment;
};