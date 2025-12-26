const comptablesService = require('../services/comptablesService');

exports.getComptables = async (req, res) => {
  try {
    const comptables = await comptablesService.getAllComptables();
    res.json(comptables);
  } catch (err) {
    console.error(err);
    res.status(500).json({ message: "Database error" });
  }
};

exports.getComptableProfile = async (req, res) => {
  try {
    const { id } = req.params;
    const comptable = await comptablesService.getComptableById(id);
    if (!comptable) {
      return res.status(404).json({ message: "Comptable not found" });
    }
    res.json(comptable);
  } catch (err) {
    console.error(err);
    res.status(500).json({ message: "Database error" });
  }
};

exports.createComptable = async (req, res) => {
  try {
    const newComptable = req.body;
    await comptablesService.createComptable(newComptable);
    res.status(201).json(newComptable);
  } catch (err) {
    console.error(err);
    res.status(500).json({ message: "Database error" });
  }
};

exports.updateComptable = async (req, res) => {
  try {
    const { id } = req.params;
    const updatedData = req.body;
    
    console.log('UPDATE COMPTABLE REQUEST:');
    console.log('User ID:', id);
    console.log('Request body:', updatedData);
    
    await comptablesService.updateComptable(id, updatedData);
    
    console.log('Comptable updated successfully');
    res.json({ message: "Comptable updated successfully" });
  } catch (err) {
    console.error('Error in updateComptable:', err);
    res.status(500).json({ message: "Database error" });
  }
};

exports.updateComptablePassword = async (req, res) => {
  try {
    const { id } = req.params;
    const { currentPassword, newPassword } = req.body;
    await comptablesService.updateComptablePassword(id, currentPassword, newPassword);
    res.json({ message: "Password updated successfully" });
  } catch (err) {
    console.error(err);
    if (err.message === "Current password is incorrect") {
      return res.status(400).json({ message: err.message });
    }
    res.status(500).json({ message: "Database error" });
  }
};

exports.deleteComptable = async (req, res) => {
  try {
    await comptablesService.deleteComptable(req.params.id);
    res.json({ message: "Comptable deleted successfully" });
  } catch (err) {
    console.error(err);
    res.status(500).json({ message: "Database error" });
  }
};

exports.toggleStatus = async (req, res) => {
  try {
    const { id } = req.params;
    const { status } = req.body;
    await comptablesService.updateStatus(id, status);
    res.json({ message: "Status updated successfully" });
  } catch (err) {
    console.error(err);
    res.status(500).json({ message: "Database error" });
  }
};