module.exports = (sequelize, Sequelize) => {
  const Authorship = sequelize.define("authorship", {
    bookId: { type: Sequelize.INTEGER },
    authorId: { type: Sequelize.INTEGER }
  });
  return Authorship;
};