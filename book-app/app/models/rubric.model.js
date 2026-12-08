module.exports = (sequelize, Sequelize) => {
  const Rubric = sequelize.define("rubric", {
    name: { type: Sequelize.STRING },
    baseRubricId: { type: Sequelize.INTEGER }, // Ссылка на саму себя (Баз. код рубрики)
    description: { type: Sequelize.STRING }
  });
  return Rubric;
};