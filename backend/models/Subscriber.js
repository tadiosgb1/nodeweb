
module.exports = (sequelize, Sequelize) => {
  const Subscriber = sequelize.define("Subscriber", {
    id: { type: Sequelize.INTEGER, primaryKey: true, autoIncrement: true },
    email: { type: Sequelize.STRING },
    name: { type: Sequelize.STRING }
  }, {
    tableName: "subscribers"
  });

  return Subscriber;
};
