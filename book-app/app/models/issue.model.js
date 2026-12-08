module.exports = (sequelize, Sequelize) => {
  const Issue = sequelize.define("issue", {
    saleId: { type: Sequelize.INTEGER },
    controllerId: { type: Sequelize.INTEGER }, // Контролер
    receiveTime: { type: Sequelize.DATE }
  });
  return Issue;
};