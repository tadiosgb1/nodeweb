
module.exports = (sequelize, Sequelize) => {
  const News = sequelize.define("News", {
    id: { type: Sequelize.INTEGER, primaryKey: true, autoIncrement: true },
    title: { type: Sequelize.STRING },
    content: { type: Sequelize.STRING },
    author: { type: Sequelize.STRING },
    date: { type: Sequelize.STRING },
    image: { type: Sequelize.STRING }
  }, {
    tableName: "news"
  });

  return News;
};
