module.exports = (sequelize, Sequelize) => {
  const BookPriceList = sequelize.define("bookPriceList", {
    priceListId: { type: Sequelize.INTEGER },
    bookId: { type: Sequelize.INTEGER },
    price: { type: Sequelize.DECIMAL(10, 2) }
  });
  return BookPriceList;
};