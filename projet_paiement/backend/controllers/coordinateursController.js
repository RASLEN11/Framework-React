const coordinateursService = require('../services/coordinateursService');

exports.getCoordinateurs = async (req, res) => {
  try {
    const coordinateurs = await coordinateursService.getAllCoordinateurs();
    res.json(coordinateurs);
  } catch (err) {
    console.error(err);
    res.status(500).json({ message: "Database error" });
  }
};

exports.getCoordinateurProfile = async (req, res) => {
  try {
    const { id } = req.params;
    const coordinateur = await coordinateursService.getCoordinateurById(id);
    if (!coordinateur) {
      return res.status(404).json({ message: "Coordinateur not found" });
    }
    res.json(coordinateur);
  } catch (err) {
    console.error(err);
    res.status(500).json({ message: "Database error" });
  }
};

exports.updateCoordinateur = async (req, res) => {
  try {
    const { id } = req.params;
    const updatedData = req.body;
    await coordinateursService.updateCoordinateur(id, updatedData);
    res.json({ message: "Coordinateur updated successfully" });
  } catch (err) {
    console.error(err);
    res.status(500).json({ message: "Database error" });
  }
};

exports.updateCoordinateurPassword = async (req, res) => {
  try {
    const { id } = req.params;
    const { currentPassword, newPassword } = req.body;
    await coordinateursService.updateCoordinateurPassword(id, currentPassword, newPassword);
    res.json({ message: "Password updated successfully" });
  } catch (err) {
    console.error(err);
    if (err.message === "Current password is incorrect") {
      return res.status(400).json({ message: err.message });
    }
    res.status(500).json({ message: "Database error" });
  }
};

exports.deleteCoordinateur = async (req, res) => {
  try {
    await coordinateursService.deleteCoordinateur(req.params.id);
    res.json({ message: "Coordinateur deleted successfully" });
  } catch (err) {
    console.error(err);
    res.status(500).json({ message: "Database error" });
  }
};

exports.createCoordinateur = async (req, res) => {
  try {
    const newCoordinateur = await coordinateursService.createCoordinateur(req.body);
    res.json(newCoordinateur);
  } catch (err) {
    console.error(err);
    res.status(500).json({ message: "Database error" });
  }
};