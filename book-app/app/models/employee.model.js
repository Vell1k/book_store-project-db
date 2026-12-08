module.exports = (sequelize, Sequelize) => {
  const Employee = sequelize.define("employee", {
    firstName: { type: Sequelize.STRING },
    lastName: { type: Sequelize.STRING },
    position: { type: Sequelize.STRING },
    hall: { type: Sequelize.STRING }
  });
  return Employee;
};