const { Blog } = require("../models");

const createBlog = async (req, res) => {
  if (!req.body) {
    res.status(400).send({ message: "Blog cannot empty" });
  }
  const { title, category, createdBy, description, published } = req.body;
  try {
    const data = await Blog.create({
      title,
      category,
      createdBy,
      description,
      published,
    });
    res
      .status(200)
      .send({ status: 200, message: "Blog Created Successfully", data });
  } catch (err) {
    res.status(500).send({ message: err });
  }
};

const findAllBlogs = async (req, res) => {
  try {
    const data = await Blog.findAll();
    if (!data) {
      res.status(500).send({ message: "Blog Not Found" });
    }
    res
      .status(200)
      .send({ status: 200, message: "Blog fetched Successfully", data });
  } catch (err) {
    res.status(500).send({ message: err.message });
  }
};

const getBlog = async (req, res) => {
  const id = req.params.id;
  try {
    const data = await Blog.findByPk(id);
    if (!data) {
      res
        .status(500)
        .send({ message: "The blog you want to delete not present" });
    }
    res
      .status(200)
      .send({ status: 200, message: "Blog fetched Successfully", data });
  } catch (err) {
    res.status(500).send({ message: err.message });
  }
};

const deleteBlog = async (req, res) => {
  const id = req.params.id;

  if (!id) {
    res.status(500).send({ message: "Pls Provide ID AS Params" });
  }
  try {
    const data = await Blog.destroy({
      where: { id: id },
    });
    console.log("deleteBlog", data);
    if (data == 0) {
      res
        .status(500)
        .send({ message: "The blog you want to delete not present " });
    }
    res
      .status(200)
      .send({
        status: 200,
        message: `Blog with id ${id} deleted Successfully`,
      });
  } catch (err) {
    res.status(500).send({ message: err.message });
  }
};

const updateBlog = async (req,res) => {
  const id = req.params.id;
  console.log("ssssssss",id)
  if (!id) {
    res.status(500).send({ message: "Pls Provide ID AS Params" });
  }
  try {
    const data = await Blog.update(req.body, {
      where: { id: id },
    });
    if (data == 0) {
      res
        .status(500)
        .send({ message: "The blog you want to delete not present " });
    }
    res
      .status(200)
      .send({ status: 200, message: `Blog with id ${id} update Successfully` });
  } catch (err) {
    res.status(500).send({ message: err.message });
  }
};

module.exports = { createBlog, findAllBlogs, getBlog, deleteBlog, updateBlog };
