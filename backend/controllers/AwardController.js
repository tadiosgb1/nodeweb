
const db = require("../models");
const Award = db.Award;

module.exports = {
  async getAll(req, res) {
    try {
      const data = await Award.findAll();
      res.json(data);
    } catch (e) { res.status(500).json({ error: e.message }); }
  },

  async getOne(req, res) {
    try {
      const data = await Award.findByPk(req.params.id);
      if (!data) return res.status(404).json({ error: "Not found" });
      res.json(data);
    } catch (e) { res.status(500).json({ error: e.message }); }
  },

  async create(req, res) {
    try {
      const data = await Award.create(req.body);
      res.json(data);
    } catch (e) { res.status(500).json({ error: e.message }); }
  },

  async update(req, res) {
    try {
      const data = await Award.update(req.body, { where: { id: req.params.id }});
      res.json(data);
    } catch (e) { res.status(500).json({ error: e.message }); }
  },

  async delete(req, res) {
    try {
      await Award.destroy({ where: { id: req.params.id }});
      res.json({ success: true });
    } catch (e) { res.status(500).json({ error: e.message }); }
  }
};
