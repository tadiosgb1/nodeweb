
module.exports = (sequelize, Sequelize) => {
  const Team = sequelize.define("Team", {
    id: { type: Sequelize.INTEGER, primaryKey: true, autoIncrement: true },
    name: { type: Sequelize.STRING },
    role: { type: Sequelize.STRING },
    bio: { type: Sequelize.STRING },
    photo: { type: Sequelize.STRING }
  }, {
    tableName: "teams"
  });

  return Team;
};
