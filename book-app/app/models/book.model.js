module.exports = (sequelize, Sequelize) => {
  const Book = sequelize.define("book", {
    isbn: { type: Sequelize.STRING },
    title: { type: Sequelize.STRING },
    publishYear: { type: Sequelize.INTEGER },
    pages: { type: Sequelize.INTEGER },
    binding: { type: Sequelize.STRING },
    description: { type: Sequelize.STRING },
    rubricId: { type: Sequelize.INTEGER },
    publisherId: { type: Sequelize.INTEGER }
  });
  return Book;
};