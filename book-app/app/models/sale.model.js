module.exports = (sequelize, Sequelize) => {
  const Sale = sequelize.define("sale", {
    priceListId: { type: Sequelize.INTEGER },
    customerId: { type: Sequelize.INTEGER },
    sellerId: { type: Sequelize.INTEGER }, // Сотрудник
    discount: { type: Sequelize.DECIMAL(5, 2) },
    paymentTime: { type: Sequelize.DATE },
    cancelTime: { type: Sequelize.DATE }
  });
  return Sale;
};