const formateursService = require('../services/formateursService');

exports.getFormateurs = async (req, res) => {
  try {
    const formateurs = await formateursService.getAllFormateurs();
    res.json(formateurs);
  } catch (err) {
    console.error(err);
    res.status(500).json({ message: "Database error" });
  }
};

exports.getFormateurProfile = async (req, res) => {
  try {
    const { id } = req.params;
    const formateur = await formateursService.getFormateurById(id);
    if (!formateur) {
      return res.status(404).json({ message: "Formateur not found" });
    }
    res.json(formateur);
  } catch (err) {
    console.error(err);
    res.status(500).json({ message: "Database error" });
  }
};

exports.updateFormateur = async (req, res) => {
  try {
    const { id } = req.params;
    const updatedData = req.body;
    await formateursService.updateFormateur(id, updatedData);
    res.json({ message: "Formateur updated successfully" });
  } catch (err) {
    console.error(err);
    res.status(500).json({ message: "Database error" });
  }
};

exports.updateFormateurPassword = async (req, res) => {
  try {
    const { id } = req.params;
    const { currentPassword, newPassword } = req.body;
    await formateursService.updateFormateurPassword(id, currentPassword, newPassword);
    res.json({ message: "Password updated successfully" });
  } catch (err) {
    console.error(err);
    if (err.message === "Current password is incorrect") {
      return res.status(400).json({ message: err.message });
    }
    res.status(500).json({ message: "Database error" });
  }
};

exports.deleteFormateur = async (req, res) => {
  try {
    await formateursService.deleteFormateur(req.params.id);
    res.json({ message: "Formateur deleted successfully" });
  } catch (err) {
    console.error(err);
    res.status(500).json({ message: "Database error" });
  }
};

exports.createFormateur = async (req, res) => {
  try {
    const newFormateur = await formateursService.createFormateur(req.body);
    res.json(newFormateur);
  } catch (err) {
    console.error(err);
    res.status(500).json({ message: "Database error" });
  }
};