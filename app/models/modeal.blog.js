module.exports = (sequelize, Sequelize) => {
  const Blog = sequelize.define("Blog", {
    title: {
      type: Sequelize.STRING,
    },
    category:{
        type:Sequelize.STRING
    },
    createdBy:{
          type:Sequelize.STRING
    },
    description: {
      type: Sequelize.STRING,
    },
    published: {
      type: Sequelize.BOOLEAN,
    },
  });

  return Blog;
};
