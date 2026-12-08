module.exports = (sequelize, Sequelize) => {
  const BookSale = sequelize.define("bookSale", {
    saleId: { type: Sequelize.INTEGER },
    bookId: { type: Sequelize.INTEGER },
    quantity: { type: Sequelize.INTEGER }
  });
  return BookSale;
};