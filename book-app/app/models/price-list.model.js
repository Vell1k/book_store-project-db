module.exports = (sequelize, Sequelize) => {
  const PriceList = sequelize.define("priceList", {
    date: { type: Sequelize.DATE }
  });
  return PriceList;
};