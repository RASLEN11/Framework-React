const authService = require('../services/authService');

exports.login = async (req, res) => {
  const { email, password } = req.body;

  try {
    const user = await authService.authenticateUser(email, password);

    if (!user) {
      return res.status(401).json({ message: 'Invalid email or password' });
    }

    // Prepare user data based on role
    let userData = {
      id: user.id,
      name: user.name,
      email: user.email,
      role: user.role
    };

    // Add additional fields for specific roles
    if (user.role === 'formateur') {
      userData = {
        ...userData,
        id: user.id,
        fullName: user.name, // formateurs use fullName as name
        cin: user.cin || '',
        address: user.address || '',
        rib: user.rib || '',
        bank: user.bank || '',
        createdAt: user.createdAt
      };
    } else if (user.role === 'coordinateur') {
      userData = {
        ...userData,
        id: user.id,
        fullName: user.name, // coordinateurs use full_name as name
        fonction: user.fonction || '',
        cin: user.cin || '',
        rib: user.rib || '',
        bank: user.bank || '', // from banque field
        status: user.status || 'Active',
        createdAt: user.createdAt
      };
    } else if (user.role === 'comptable') {
      userData = {
        ...userData,
        fullName: user.name, // comptables use fullName as name
        status: user.status || 'Active'
      };
    }

    res.json({
      message: 'Login successful',
      user: userData
    });
  } catch (error) {
    console.error('Login error:', error);
    res.status(500).json({ message: 'Server error' });
  }
};

// Register
exports.register = async (req, res) => {
  const { name, email, password } = req.body;

  if (!name || !email || !password) {
    return res.status(400).json({ message: 'Tous les champs sont obligatoires' });
  }

  try {
    const user = await authService.registerUser(name, email, password);
    res.status(201).json({
      message: 'Compte créé avec succès',
      user : {
        id: user.id,
        name: user.name,
        email: user.email,
        role: user.role || 'user'
      }
    });
  } catch (error) {
    res.status(400).json({ message: error.message });
  }
};