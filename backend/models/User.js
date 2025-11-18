
module.exports = (sequelize, Sequelize) => {
  const User = sequelize.define("User", {
    id: { type: Sequelize.INTEGER, primaryKey: true, autoIncrement: true },
    first_name: { type: Sequelize.STRING },
    middle_name: { type: Sequelize.STRING },
    last_name: { type: Sequelize.STRING },
    email: { type: Sequelize.STRING },
    phone: { type: Sequelize.STRING },
    role: { type: Sequelize.STRING }
  }, {
    tableName: "users"
  });

  return User;
};
