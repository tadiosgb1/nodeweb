
const db = require("../models");
const Contact = db.Contact;

module.exports = {
  async getAll(req, res) {
    try {
      const data = await Contact.findAll();
      res.json(data);
    } catch (e) { res.status(500).json({ error: e.message }); }
  },

  async getOne(req, res) {
    try {
      const data = await Contact.findByPk(req.params.id);
      if (!data) return res.status(404).json({ error: "Not found" });
      res.json(data);
    } catch (e) { res.status(500).json({ error: e.message }); }
  },

  async create(req, res) {
    try {
      const data = await Contact.create(req.body);
      res.json(data);
    } catch (e) { res.status(500).json({ error: e.message }); }
  },

  async update(req, res) {
    try {
      const data = await Contact.update(req.body, { where: { id: req.params.id }});
      res.json(data);
    } catch (e) { res.status(500).json({ error: e.message }); }
  },

  async delete(req, res) {
    try {
      await Contact.destroy({ where: { id: req.params.id }});
      res.json({ success: true });
    } catch (e) { res.status(500).json({ error: e.message }); }
  }
};
