// Dashboard/Formateur/Settings/Settings.jsx
import React, { useState, useEffect, useRef } from 'react';
import axios from 'axios';
import { createWorker } from 'tesseract.js';
import Swal from 'sweetalert2';
import 'sweetalert2/dist/sweetalert2.min.css';
import { useUser } from '../../../context/UserContext'; // Adjust path as needed
import '../Styles/Settings.css';

const Settings = ({ isDarkTheme, toggleTheme }) => {
  const { user } = useUser(); // Get current formateur user from context
  const [isLoading, setIsLoading] = useState(false);
  const [showSuccess, setShowSuccess] = useState(false);
  const [ocrLoading, setOcrLoading] = useState(false);
  
  const [formData, setFormData] = useState({
    fullName: '',
    email: '',
    cin: '',
    address: '',
    rib: '',
    bank: '',
    currentPassword: '',
    newPassword: '',
    confirmPassword: ''
  });

  const [errors, setErrors] = useState({});
  const [dragActive, setDragActive] = useState(false);
  const [uploadedImage, setUploadedImage] = useState(null);
  const [imagePreview, setImagePreview] = useState(null);
  const fileInputRef = useRef(null);

  const getUserId = () => {
    return user?.id || user?.user_id;
  };

  useEffect(() => {
    if (user) {
      console.log('Formateur user context data:', user);
      console.log('User ID for API calls:', getUserId());
      
      setFormData(prev => ({
        ...prev,
        fullName: user.fullName || user.name || '',
        email: user.email || '',
        cin: user.cin || '',
        address: user.address || '',
        rib: user.rib || '',
        bank: user.bank || ''
      }));
    }
  }, [user]);

  const handleDrag = (e) => {
    e.preventDefault();
    e.stopPropagation();
    if (e.type === "dragenter" || e.type === "dragover") {
      setDragActive(true);
    } else if (e.type === "dragleave") {
      setDragActive(false);
    }
  };

  const handleDrop = (e) => {
    e.preventDefault();
    e.stopPropagation();
    setDragActive(false);
    
    if (e.dataTransfer.files && e.dataTransfer.files[0]) {
      const file = e.dataTransfer.files[0];
      handleImageUpload(file);
    }
  };

  const handleFileChange = (e) => {
    if (e.target.files && e.target.files[0]) {
      const file = e.target.files[0];
      handleImageUpload(file);
    }
  };

  const handleImageUpload = (file) => {
    if (!file.type.match('image.*')) {
      Swal.fire({
        icon: 'error',
        title: 'Invalid File',
        text: 'Please upload an image file (JPEG, PNG, etc.)',
        confirmButtonColor: '#3b82f6',
      });
      return;
    }

    if (file.size > 5 * 1024 * 1024) {
      Swal.fire({
        icon: 'error',
        title: 'File Too Large',
        text: 'Please upload an image smaller than 5MB',
        confirmButtonColor: '#3b82f6',
      });
      return;
    }

    // Create preview
    const reader = new FileReader();
    reader.onload = (e) => {
      setImagePreview(e.target.result);
    };
    reader.readAsDataURL(file);

    setUploadedImage(file);
    extractTextFromImage(file);
  };

  // Extract text from image using Tesseract.js
const extractTextFromImage = async (file) => {
  setOcrLoading(true);
  
  try {
    // Show loading message
    Swal.fire({
      title: 'Processing Image',
      text: 'Extracting text from image... This may take a moment.',
      allowOutsideClick: false,
      didOpen: () => {
        Swal.showLoading();
      },
    });

    // Create worker WITHOUT the logger and errorHandler functions
    // These functions cannot be passed to Web Workers
    const worker = await createWorker();
    
    console.log('Worker created, loading language...');
    
    // Try with single language first (English is most reliable)
    try {
      await worker.loadLanguage('eng');
      await worker.initialize('eng');
      console.log('Loaded English language');
    } catch (langError) {
      console.warn('English language failed, trying French:', langError);
      try {
        await worker.loadLanguage('fra');
        await worker.initialize('fra');
        console.log('Loaded French language');
      } catch (frenchError) {
        console.warn('French language failed, trying Arabic');
        try {
          await worker.loadLanguage('ara');
          await worker.initialize('ara');
          console.log('Loaded Arabic language');
        } catch (arabicError) {
          console.warn('All languages failed, trying without specific language');
          await worker.loadLanguage();
          await worker.initialize();
          console.log('Loaded default language');
        }
      }
    }

    await worker.setParameters({
      tessedit_pageseg_mode: '3',
      preserve_interword_spaces: '1',
    });
    
    const dataUrl = await new Promise((resolve, reject) => {
      const reader = new FileReader();
      reader.onload = (e) => resolve(e.target.result);
      reader.onerror = (e) => reject(new Error('Failed to read file'));
      reader.readAsDataURL(file);
    });
    
    console.log('Starting OCR recognition...');
    
    // Recognize text (remove the timeout promise for now to simplify)
    const { data: { text } } = await worker.recognize(dataUrl);
    
    console.log('OCR extracted text length:', text.length);
    console.log('First 500 chars:', text.substring(0, 500));
    
    // Process extracted text
    const extractedData = processExtractedText(text);
    
    console.log('Processed data:', extractedData);
    
    // Update form fields
    setFormData(prev => ({
      ...prev,
      rib: extractedData.rib || prev.rib,
      bank: extractedData.bank || prev.bank
    }));
    
    await worker.terminate();
    
    Swal.close(); // Close loading modal
    
    // Show success based on what was found
    let successMessage = 'Text extracted successfully!';
    if (extractedData.rib || extractedData.bank) {
      const foundItems = [];
      if (extractedData.bank) foundItems.push(`Bank: ${extractedData.bank}`);
      if (extractedData.rib) foundItems.push(`RIB: ${extractedData.rib.substring(0, 8)}...`);
      successMessage = `Found: ${foundItems.join(', ')}`;
    } else {
      successMessage = 'Text extracted but no RIB or Bank found. Please check the image quality or enter manually.';
    }
    
    Swal.fire({
      toast: true,
      icon: extractedData.rib || extractedData.bank ? 'success' : 'info',
      title: successMessage,
      position: 'top',
      showConfirmButton: false,
      timer: 5000,
      timerProgressBar: true,
      background: isDarkTheme ? '#1e293b' : '#ffffff',
      color: isDarkTheme ? '#f1f5f9' : '#1e293b',
      borderRadius: '12px'
    });
    
  } catch (error) {
    console.error('OCR Error details:', error);
    Swal.close(); // Close any open modals
    
    // Show more specific error messages
    let errorMessage = 'Could not extract text from image. Please try again or enter manually.';
    let errorType = 'error';
    
    if (error.message.includes('timeout')) {
      errorMessage = 'OCR processing took too long. Please try with a smaller or clearer image.';
    } else if (error.message.includes('network') || error.message.includes('fetch')) {
      errorMessage = 'Network error. Tesseract needs to download language data on first use. Please check your internet connection.';
    } else if (error.message.includes('language')) {
      errorMessage = 'Language data not available. Please try with a different image or enter manually.';
    } else if (error.message.includes('Failed to read file')) {
      errorMessage = 'Could not read the image file. Please try with a different image.';
    }
    
    Swal.fire({
      icon: errorType,
      title: 'Extraction Failed',
      text: errorMessage,
      confirmButtonColor: '#3b82f6',
      footer: '<small>Tip: Use a clear, well-lit image focusing on the RIB section</small>'
    });
  } finally {
    setOcrLoading(false);
  }
};

const processExtractedText = (text) => {
  console.log('Extracted text:', text); // Debug: See what text was extracted
  
  // Extract RIB and IBAN separately with better patterns
  let ribFound = '';
  let ibanFound = '';
  
  // 1. First, look for patterns near RIB labels
  // Look for RIB followed by numbers on the same line or next line
  const ribWithLabelPatterns = [
    /RIB\s*[:]?\s*(\d[\d\s]{15,})/gi, // RIB: followed by numbers with spaces
    /RIB\s*[:]?\s*(\d{20})/gi, // RIB: followed by exactly 20 digits
    /رقم الحساب المصرفي\s*[:]?\s*(\d[\d\s]{15,})/gi, // Arabic: رقم الحساب المصرفي
    /كشف هوية بنكية\s*[:]?\s*(\d[\d\s]{15,})/gi, // Arabic: كشف هوية بنكية
  ];
  
  // 2. Look for standalone 20-digit numbers (RIB format)
  const standalone20DigitPattern = /\b(\d{20})\b/g;
  
  // 3. Look for IBAN patterns (24 characters starting with TN)
  const ibanPatterns = [
    /IBAN\s*[:]?\s*(TN\d{22})/gi, // IBAN: TN followed by 22 digits
    /IBAN\s*[:]?\s*([A-Z]{2}\d{22})/gi, // IBAN: 2 letters + 22 digits
    /رقم الحساب المصرفي الدولي\s*[:]?\s*(TN\d{22})/gi, // Arabic IBAN
  ];
  
  // Try RIB patterns first
  for (const pattern of ribWithLabelPatterns) {
    const matches = text.match(pattern);
    if (matches) {
      // Extract just the numbers
      const numberMatch = matches[0].match(/\d+/g);
      if (numberMatch) {
        const cleanedNumber = numberMatch.join('');
        if (cleanedNumber.length === 20) {
          ribFound = cleanedNumber;
          console.log('Found RIB with labeled pattern:', pattern, '->', ribFound);
          break;
        }
      }
    }
  }
  
  // If no RIB found with labels, try standalone 20-digit numbers
  if (!ribFound) {
    const standaloneMatches = text.match(standalone20DigitPattern);
    if (standaloneMatches) {
      // Check if any of these 20-digit numbers look like a Tunisian RIB
      for (const match of standaloneMatches) {
        const cleaned = match.replace(/\s/g, '');
        if (cleaned.length === 20) {
          // Check if it starts with a valid Tunisian bank code (01-31)
          const bankCode = cleaned.substring(0, 2);
          if (parseInt(bankCode) >= 1 && parseInt(bankCode) <= 31) {
            ribFound = cleaned;
            console.log('Found standalone RIB:', ribFound);
            break;
          }
        }
      }
    }
  }
  
  // Look for IBAN separately
  for (const pattern of ibanPatterns) {
    const matches = text.match(pattern);
    if (matches) {
      // Extract just the IBAN
      const ibanMatch = matches[0].match(/[A-Z]{2}\d{22}/);
      if (ibanMatch) {
        ibanFound = ibanMatch[0];
        console.log('Found IBAN with pattern:', pattern, '->', ibanFound);
        break;
      }
    }
  }
  
  // If we have IBAN but no RIB, extract RIB from IBAN (remove TN and last 2 digits)
  if (!ribFound && ibanFound) {
    if (ibanFound.startsWith('TN') && ibanFound.length === 24) {
      // Tunisian IBAN: TN + 22 digits
      // RIB is the last 20 digits of the IBAN (removing TN country code and 2 check digits)
      ribFound = ibanFound.substring(4); // Remove "TN59" (country code + check digits)
      console.log('Extracted RIB from IBAN:', ibanFound, '->', ribFound);
    }
  }
  
  // Validate RIB is exactly 20 digits
  if (ribFound && ribFound.length !== 20) {
    console.log('RIB found but not 20 digits:', ribFound.length);
    // Try to clean and validate
    const cleanedRib = ribFound.replace(/\D/g, '');
    if (cleanedRib.length === 20) {
      ribFound = cleanedRib;
    } else {
      ribFound = ''; // Invalid RIB
    }
  }
  
  // Extract Bank name (Tunisian banks)
  const tunisianBanks = [
    // Major Tunisian banks
    'Banque Centrale de Tunisie',
    'Banque de Tunisie',
    'Banque Internationale Arabe de Tunisie (BIAT)',
    'Banque de l\'Habitat (BH)',
    'Banque Nationale Agricole (BNA)',
    'Banque de Tunisie et des Emirats (BTE)',
    'Banque de Financement des Petites et Moyennes Entreprises (BFPME)',
    'Banque Tunisienne de Solidarité (BTS)',
    'Banque de Tunisie et des Emirats (BTE)',
    'Banque Tuniso Koweitienne (BTK)',
    'Banque Attijari de Tunisie',
    'Banque de Tunisie (BT)',
    'Banque Zitouna',
    'Amen Bank',
    'Société Tunisienne de Banque (STB)',
    'Union Internationale de Banques (UIB)',
    'Union Bancaire pour le Commerce et l\'Industrie (UBCI)',
    'Arab Tunisian Bank (ATB)',
    'Qatar National Bank (QNB)',
    'Crédit Foncier de Tunisie',
    
    // Bank abbreviations and common names
    'BIAT',
    'BH',
    'BNA',
    'BTE',
    'BTS',
    'BTK',
    'STB',
    'UIB',
    'UBCI',
    'ATB',
    'QNB',
    
    // French names (commonly used)
    'Banque Centrale',
    'Banque Internationale',
    'Banque de l\'Habitat',
    'Banque Nationale',
    'Banque de Financement',
    'Banque Tunisienne',
    'Banque Attijari',
    'Banque Zitouna',
    'Société Tunisienne',
    'Union Internationale',
    'Union Bancaire',
    'Arab Tunisian',
    'Crédit Foncier',
    
    // Arabic names (transliterated)
    'البنك المركزي التونسي',
    'بنك تونس',
    'البنك العربي الدولي',
    'بنك الإسكان',
    'البنك الوطني الفلاحي',
    'بنك تونس والإمارات',
    'بنك تمويل المؤسسات الصغيرة والمتوسطة',
    'بنك التضامن التونسي',
    'بنك التونسي الكويتي',
    'بنك التجاري',
    'بنك الزيتونة',
    'أمان بنك',
    'الشركة التونسية للبنك',
    'البنك الدولي',
    'البنك العربي',
  ];
  
  let bankFound = '';
  
  // Search for bank names in the extracted text
  for (const bank of tunisianBanks) {
    // Check both the exact bank name and its variations
    const bankNameLower = bank.toLowerCase();
    const textLower = text.toLowerCase();
    
    // Check if bank name appears in text
    if (textLower.includes(bankNameLower)) {
      bankFound = bank;
      console.log('Found bank:', bank);
      break;
    }
    
    // Also check for bank codes in the text (common in RIB documents)
    if (bank.length <= 10) { // Likely an abbreviation
      // Look for patterns like "BANK: BIAT" or "Banque: BIAT"
      const bankPattern = new RegExp(`(banque|bank|بنك)[\\s:]*${bankNameLower}`, 'i');
      if (bankPattern.test(text)) {
        bankFound = bank;
        console.log('Found bank with pattern:', bank);
        break;
      }
    }
  }
  
  // If no bank found, try to extract from RIB bank code
  if (!bankFound && ribFound && ribFound.length === 20) {
    const bankCodes = {
      '01': 'Banque Centrale de Tunisie',
      '02': 'Banque de Tunisie',
      '03': 'Société Tunisienne de Banque (STB)',
      '04': 'Banque de l\'Habitat (BH)',
      '07': 'Banque Nationale Agricole (BNA)',
      '08': 'Banque Internationale Arabe de Tunisie (BIAT)',
      '10': 'Banque Attijari de Tunisie',
      '11': 'Union Internationale de Banques (UIB)',
      '14': 'Banque de Tunisie et des Emirats (BTE)',
      '16': 'Amen Bank',
      '17': 'Arab Tunisian Bank (ATB)',
      '20': 'Banque Zitouna',
      '21': 'Banque Tunisienne de Solidarité (BTS)',
      '23': 'Union Bancaire pour le Commerce et l\'Industrie (UBCI)',
      '24': 'Banque Tuniso Koweitienne (BTK)',
      '25': 'Banque Zitouna',
      '31': 'Qatar National Bank (QNB)',
    };
    
    // Extract first 2 digits from RIB (bank code)
    const bankCode = ribFound.substring(0, 2);
    if (bankCodes[bankCode]) {
      bankFound = bankCodes[bankCode];
      console.log('Found bank from RIB code:', bankCode, '->', bankFound);
    }
  }
  
  // Extract additional bank info if available
  const bankInfo = extractBankInfo(text);
  if (bankInfo && !bankFound) {
    bankFound = bankInfo;
  }
  
  return {
    rib: ribFound || '',
    bank: bankFound || '',
    iban: ibanFound || '' // Keep IBAN for reference if needed
  };
};

// Helper function to extract more detailed bank information
const extractBankInfo = (text) => {
  // Look for bank addresses or specific phrases
  const bankPhrases = [
    // Tunisian bank headquarters addresses (common in RIB documents)
    { 
      regex: /(avenue|av\.|rue)\s+(habib\s+bourguiba|mohamed\s+v|7\s+novembre)/i,
      bank: 'Banque Centrale de Tunisie'
    },
    { 
      regex: /(avenue\s+de\s+paris|av\.\s+de\s+paris)/i,
      bank: 'Banque de Tunisie'
    },
    { 
      regex: /(avenue\s+habib\s+chaabane|av\.\s+habib\s+chaabane)/i,
      bank: 'Société Tunisienne de Banque (STB)'
    },
    { 
      regex: /(amen\s+bank|أمان\s+بنك)/i,
      bank: 'Amen Bank'
    },
    { 
      regex: /(attijari\s+bank|التجاري\s+بنك)/i,
      bank: 'Banque Attijari de Tunisie'
    },
    { 
      regex: /(qatar\s+national\s+bank|QNB)/i,
      bank: 'Qatar National Bank (QNB)'
    },
    { 
      regex: /(banque\s+zitouna|zitouna\s+bank)/i,
      bank: 'Banque Zitouna'
    },
    { 
      regex: /(بَنْك\s+الزيتونة|الزيتونة)/i,
      bank: 'Banque Zitouna'
    },
  ];
  
  for (const phrase of bankPhrases) {
    if (phrase.regex.test(text)) {
      console.log('Found bank from phrase:', phrase.bank);
      return phrase.bank;
    }
  }
  
  return '';
};

  // Remove uploaded image
  const removeImage = () => {
    setUploadedImage(null);
    setImagePreview(null);
    if (fileInputRef.current) {
      fileInputRef.current.value = '';
    }
  };

  // Trigger file input click
  const triggerFileInput = () => {
    if (fileInputRef.current) {
      fileInputRef.current.click();
    }
  };

  const checkEmailExists = async (email) => {
    try {
      const res = await axios.get(`http://localhost:5000/api/formateurs`);
      const currentUserId = getUserId();
      return res.data.some(u => u.email === email && u.id !== currentUserId);
    } catch (error) {
      console.error('Error checking email:', error);
      return false;
    }
  };

  const validateField = (name, value) => {
    const newErrors = { ...errors };
    
    switch (name) {
      case 'cin':
        if (value && !/^\d{8}$/.test(value)) {
          newErrors.cin = 'CIN must contain 8 digits';
        } else {
          delete newErrors.cin;
        }
        break;
      
      case 'email':
        if (value && !/^[^\s@]+@[^\s@]+\.[^\s@]+$/.test(value)) {
          newErrors.email = 'Invalid email format';
        } else {
          delete newErrors.email;
        }
        break;
      
      case 'rib':
        // Simplified RIB validation - only check if it's not empty
        if (value && value.trim() === '') {
          newErrors.rib = 'RIB is required';
        } else {
          delete newErrors.rib;
        }
        break;
      
      case 'newPassword':
        if (value && value.length < 8) {
          newErrors.newPassword = 'Password must contain at least 8 characters';
        } else if (value) {
          // Check password strength if password is provided
          const strength = calculatePasswordStrength(value).strength;
          if (strength < 50) {
            newErrors.newPassword = 'Password is too weak';
          } else {
            delete newErrors.newPassword;
          }
        } else {
          delete newErrors.newPassword;
        }
        break;
      
      case 'confirmPassword':
        if (value && value !== formData.newPassword) {
          newErrors.confirmPassword = 'Passwords do not match';
        } else {
          delete newErrors.confirmPassword;
        }
        break;
      
      default:
        break;
    }
    
    setErrors(newErrors);
    return Object.keys(newErrors).length === 0;
  };

  const handleInputChange = (e) => {
    const { name, value } = e.target;
    setFormData(prev => ({
      ...prev,
      [name]: value
    }));

    validateField(name, value);
  };

  // Simplified RIB validation - accepts any non-empty RIB
  const validateRIB = (rib) => {
    if (!rib || rib.trim() === '') {
      return { isValid: false, message: 'RIB is required' };
    }
    
    return { isValid: true, message: 'Valid RIB' };
  };

  const ribValidation = validateRIB(formData.rib);

  const handleSubmit = async (e) => {
    e.preventDefault();
  setIsLoading(true);
  setShowSuccess(false);

  try {
    const userId = getUserId();
    if (!user || !userId) {
      Swal.fire({
        icon: 'error',
        title: 'Login Required',
        text: 'User not logged in',
        confirmButtonColor: '#3b82f6',
      });
      setIsLoading(false);
      return;
    }

    const { currentPassword, newPassword, confirmPassword, fullName, email, cin, address, rib, bank } = formData;

    console.log('Form submission - User ID:', userId);
    console.log('Form data:', { fullName, email, cin, address, rib, bank });

    // Validate all required fields
    if (!fullName || !cin || !email || !rib || !bank) {
      Swal.fire({
        icon: 'warning',
        title: 'Missing Information',
        text: 'Please fill all required fields',
        confirmButtonColor: '#3b82f6',
      });
      setIsLoading(false);
      return;
    }

    // Validate CIN format
    if (!/^\d{8}$/.test(cin)) {
      Swal.fire({
        icon: 'warning',
        title: 'Invalid CIN',
        text: 'CIN must contain exactly 8 digits',
        confirmButtonColor: '#3b82f6',
      });
      setIsLoading(false);
      return;
    }

    // Validate email format
    if (!/^[^\s@]+@[^\s@]+\.[^\s@]+$/.test(email)) {
      Swal.fire({
        icon: 'warning',
        title: 'Invalid Email',
        text: 'Please enter a valid email address',
        confirmButtonColor: '#3b82f6',
      });
      setIsLoading(false);
      return;
    }

    // Validate RIB format (20 digits)
    const cleanRib = rib.replace(/\D/g, '');
    if (cleanRib.length !== 20) {
      Swal.fire({
        icon: 'warning',
        title: 'Invalid RIB',
        text: 'RIB must be exactly 20 digits',
        confirmButtonColor: '#3b82f6',
      });
      setIsLoading(false);
      return;
    }

    // Check if RIB starts with valid Tunisian bank code (01-31)
    const bankCode = cleanRib.substring(0, 2);
    const bankCodeNum = parseInt(bankCode);
    if (bankCodeNum < 1 || bankCodeNum > 31) {
      Swal.fire({
        icon: 'warning',
        title: 'Invalid Bank Code',
        text: `RIB starts with ${bankCode}. Tunisian bank codes are between 01 and 31.`,
        confirmButtonColor: '#3b82f6',
      });
      setIsLoading(false);
      return;
    }

      // Check if passwords are being changed
      const isChangingPassword = currentPassword || newPassword || confirmPassword;
      
      if (isChangingPassword) {
        // If any password field is filled, ALL password fields must be filled
        if (!currentPassword || !newPassword || !confirmPassword) {
          Swal.fire({
            icon: 'warning',
            title: 'Password Fields Required',
            text: 'Please fill all password fields to change password',
            confirmButtonColor: '#3b82f6',
          });
          setIsLoading(false);
          return;
        }

        // Validate new password
        if (newPassword.length < 8) {
          Swal.fire({
            icon: 'warning',
            title: 'Weak Password',
            text: 'New password must be at least 8 characters long',
            confirmButtonColor: '#3b82f6',
          });
          setIsLoading(false);
          return;
        }

        if (newPassword !== confirmPassword) {
          Swal.fire({
            icon: 'warning',
            title: 'Password Mismatch',
            text: 'Passwords do not match',
            confirmButtonColor: '#3b82f6',
          });
          setIsLoading(false);
          return;
        }

        if (newPassword === currentPassword) {
          Swal.fire({
            icon: 'warning',
            title: 'Same Password',
            text: 'New password cannot be the same as the current password',
            confirmButtonColor: '#3b82f6',
          });
          setIsLoading(false);
          return;
        }

        const passwordStrength = calculatePasswordStrength(newPassword);
        if (passwordStrength.strength < 50) {
          Swal.fire({
            icon: 'warning',
            title: 'Password Too Weak',
            text: 'Please choose a stronger password',
            confirmButtonColor: '#3b82f6',
          });
          setIsLoading(false);
          return;
        }
      }

      // Check email uniqueness (only if email changed)
      if (email !== user.email) {
        const emailExists = await checkEmailExists(email);
        if (emailExists) {
          Swal.fire({
            icon: 'warning',
            title: 'Email Already Exists',
            text: 'This email is already used by another trainer',
            confirmButtonColor: '#3b82f6',
          });
          setIsLoading(false);
          return;
        }
      }

      // Update profile (always update profile)
      await axios.put(`http://localhost:5000/api/formateurs/${userId}`, {
        fullName,
        email,
        cin,
        address,
        rib,
        bank
      });

      // Update password if changing
      if (isChangingPassword) {
        await axios.put(`http://localhost:5000/api/formateurs/${userId}/password`, {
          currentPassword,
          newPassword
        });
      }

      // Show success toast
      Swal.fire({
        toast: true,
        icon: 'success',
        title: isChangingPassword ? 'Profile and password updated successfully!' : 'Profile updated successfully!',
        position: 'top',
        showConfirmButton: false,
        timer: 3000,
        timerProgressBar: true,
        background: isDarkTheme ? '#1e293b' : '#ffffff',
        color: isDarkTheme ? '#f1f5f9' : '#1e293b',
        borderRadius: '12px'
      });
      
      setShowSuccess(true);
      setTimeout(() => setShowSuccess(false), 5000);
      
      // Reset password fields after successful update
      setFormData(prev => ({
        ...prev,
        currentPassword: '',
        newPassword: '',
        confirmPassword: ''
      }));

      // Clear errors
      setErrors({});
      
    } catch (error) {
      console.error('Error updating settings:', error);
      
      if (error.response) {
        const errorMessage = error.response.data.message || 'An error occurred while updating settings';
        
        if (error.response.status === 400 && errorMessage.includes('Current password is incorrect')) {
          Swal.fire({
            icon: 'error',
            title: 'Incorrect Password',
            text: 'Current password is incorrect. Please try again.',
            confirmButtonColor: '#3b82f6',
          });
        } else {
          Swal.fire({
            icon: 'error',
            title: 'Update Failed',
            text: errorMessage,
            confirmButtonColor: '#3b82f6',
          });
        }
      } else if (error.request) {
        Swal.fire({
          icon: 'error',
          title: 'Network Error',
          text: 'Please check your connection and try again.',
          confirmButtonColor: '#3b82f6',
        });
      } else {
        Swal.fire({
          icon: 'error',
          title: 'Unexpected Error',
          text: 'An unexpected error occurred. Please try again.',
          confirmButtonColor: '#3b82f6',
        });
      }
    } finally {
      setIsLoading(false);
    }
  };

  const calculatePasswordStrength = (password) => {
    if (!password) return { strength: 0, text: '', class: '' };
    
    let strength = 0;
    let feedback = [];
    
    if (password.length >= 8) strength += 1;
    else feedback.push('8 characters minimum');
    
    if (/[A-Z]/.test(password)) strength += 1;
    else feedback.push('1 uppercase letter');
    
    if (/[a-z]/.test(password)) strength += 1;
    else feedback.push('1 lowercase letter');
    
    if (/[0-9]/.test(password)) strength += 1;
    else feedback.push('1 number');
    
    if (/[^A-Za-z0-9]/.test(password)) strength += 1;
    else feedback.push('1 special character');
    
    const strengthMap = {
      0: { text: 'Very Weak', class: 'strength-weak' },
      1: { text: 'Weak', class: 'strength-weak' },
      2: { text: 'Medium', class: 'strength-medium' },
      3: { text: 'Strong', class: 'strength-strong' },
      4: { text: 'Very Strong', class: 'strength-very-strong' },
      5: { text: 'Excellent', class: 'strength-very-strong' }
    };
    
    return { 
      strength: (strength / 5) * 100, 
      ...strengthMap[strength],
      feedback: feedback.length > 0 ? `Missing: ${feedback.join(', ')}` : ''
    };
  };

  const passwordStrength = calculatePasswordStrength(formData.newPassword);

  const handleCancel = () => {
    Swal.fire({
      title: 'Discard Changes?',
      text: 'Are you sure you want to cancel modifications? Unsaved changes will be lost.',
      icon: 'warning',
      showCancelButton: true,
      confirmButtonColor: '#3b82f6',
      cancelButtonColor: '#64748b',
      confirmButtonText: 'Yes, discard changes',
      cancelButtonText: 'No, keep editing'
    }).then((result) => {
      if (result.isConfirmed) {
        // Reset form to current user data
        if (user) {
          setFormData({
            fullName: user.fullName || user.name || '',
            email: user.email || '',
            cin: user.cin || '',
            address: user.address || '',
            rib: user.rib || '',
            bank: user.bank || '',
            currentPassword: '',
            newPassword: '',
            confirmPassword: ''
          });
        }
        setErrors({});
        setShowSuccess(false);
        setUploadedImage(null);
        setImagePreview(null);
        
        // Show confirmation toast
        Swal.fire({
          toast: true,
          icon: 'info',
          title: 'Changes discarded',
          position: 'top',
          showConfirmButton: false,
          timer: 2000,
          timerProgressBar: true,
          background: isDarkTheme ? '#1e293b' : '#ffffff',
          color: isDarkTheme ? '#f1f5f9' : '#1e293b',
          borderRadius: '12px'
        });
      }
    });
  };

  return (
    <div className={`settings-page ${isDarkTheme ? 'dark-theme' : ''}`}>
      <div className="settings-container">
        {/* Header */}
        <div className="settings-header">
          <div className="header-content">
            <h1 className="settings-title">
              <i className="fas fa-user-cog"></i>
              Trainer Settings
            </h1>
            <p className="settings-subtitle">
              Manage your profile, banking information and preferences
            </p>
          </div>
        </div>

        <div className="settings-content">
          {showSuccess && (
            <div className="success-message">
              <i className="fas fa-check-circle"></i>
              Settings updated successfully!
            </div>
          )}

          <form onSubmit={handleSubmit}>
            {/* Personal Information */}
            <div className="settings-section">
              <div className="section-header">
                <h3 className="section-title">
                  <i className="fas fa-user"></i>
                  Personal Information
                </h3>
                <p className="section-description">
                  Your personal details
                </p>
              </div>

              <div className="settings-form">
                <div className="form-grid">
                  <div className="form-group">
                    <label htmlFor="fullName">
                      <i className="fas fa-user"></i>
                      Full Name *
                    </label>
                    <input
                      type="text"
                      id="fullName"
                      name="fullName"
                      value={formData.fullName}
                      onChange={handleInputChange}
                      placeholder="Your full name"
                      required
                    />
                  </div>

                  <div className="form-group">
                    <label htmlFor="cin">
                      <i className="fas fa-id-card"></i>
                      CIN *
                    </label>
                    <input
                      type="text"
                      id="cin"
                      name="cin"
                      value={formData.cin}
                      onChange={handleInputChange}
                      placeholder="CIN number (8 digits)"
                      required
                      maxLength={8}
                    />
                    {errors.cin && (
                      <div className="validation-message invalid">
                        <i className="fas fa-exclamation-circle"></i>
                        {errors.cin}
                      </div>
                    )}
                  </div>

                  <div className="form-group full-width">
                    <label htmlFor="email">
                      <i className="fas fa-envelope"></i>
                      Email *
                    </label>
                    <input
                      type="email"
                      id="email"
                      name="email"
                      value={formData.email}
                      onChange={handleInputChange}
                      placeholder="email@example.com"
                      required
                    />
                    {errors.email && (
                      <div className="validation-message invalid">
                        <i className="fas fa-exclamation-circle"></i>
                        {errors.email}
                      </div>
                    )}
                  </div>

                  <div className="form-group full-width">
                    <label htmlFor="address">
                      <i className="fas fa-map-marker-alt"></i>
                      Address
                    </label>
                    <textarea
                      id="address"
                      name="address"
                      value={formData.address}
                      onChange={handleInputChange}
                      placeholder="Your address"
                      rows="3"
                    />
                  </div>
                </div>
              </div>
            </div>

            {/* Banking Information */}
            <div className="settings-section">
              <div className="section-header">
                <h3 className="section-title">
                  <i className="fas fa-university"></i>
                  Banking Information
                </h3>
                <p className="section-description">
                  Your RIB to receive payments
                </p>
              </div>

              <div className="settings-form">
                {/* Image Upload Section */}
                <div className="image-upload-section">
                  <h4 className="upload-title">
                    <i className="fas fa-file-upload"></i>
                    Extract from RIB Image (Optional)
                  </h4>
                  <p className="upload-description">
                    Upload a clear image of your RIB document. Our AI will automatically extract the RIB and Bank information.
                    Supports Arabic, French, and English documents.
                  </p>

                  <div 
                    className={`upload-dropzone ${dragActive ? 'drag-active' : ''} ${ocrLoading ? 'loading' : ''}`}
                    onDragEnter={handleDrag}
                    onDragLeave={handleDrag}
                    onDragOver={handleDrag}
                    onDrop={handleDrop}
                    onClick={triggerFileInput}
                  >
                    <input
                      ref={fileInputRef}
                      type="file"
                      accept="image/*"
                      onChange={handleFileChange}
                      style={{ display: 'none' }}
                    />
                    
                    {ocrLoading ? (
                      <div className="upload-loading">
                        <i className="fas fa-spinner fa-spin"></i>
                        <p>Extracting text from image...</p>
                        <p className="upload-subtext">Detecting Arabic/French/English text</p>
                      </div>
                    ) : imagePreview ? (
                      <div className="upload-preview">
                        <div className="preview-image-container">
                          <img src={imagePreview} alt="RIB Preview" className="preview-image" />
                          <button 
                            type="button" 
                            className="remove-image-btn"
                            onClick={(e) => {
                              e.stopPropagation();
                              removeImage();
                            }}
                          >
                            <i className="fas fa-times"></i>
                          </button>
                        </div>
                        <p className="preview-text">
                          <i className="fas fa-check-circle"></i>
                          Image uploaded successfully
                        </p>
                      </div>
                    ) : (
                      <div className="upload-content">
                        <i className="fas fa-cloud-upload-alt upload-icon"></i>
                        <p className="upload-text">
                          <span className="upload-highlight">Click to upload</span> or drag and drop
                        </p>
                        <p className="upload-subtext">
                          JPEG, PNG, PDF (Max 5MB)
                        </p>
                        <div className="language-support">
                          <span className="language-tag">Arabic</span>
                          <span className="language-tag">French</span>
                          <span className="language-tag">English</span>
                        </div>
                      </div>
                    )}
                  </div>

                  {uploadedImage && !ocrLoading && (
                    <div className="extraction-status">
                      <i className="fas fa-magic"></i>
                      <span>
                        Ready to extract RIB and Bank information from: <strong>{uploadedImage.name}</strong>
                      </span>
                    </div>
                  )}
                </div>

                {/* Manual Input Fields */}
                <div className="form-grid">
                  <div className="form-group">
                    <label htmlFor="rib">
                      <i className="fas fa-credit-card"></i>
                      RIB Number *
                    </label>
                    <input
                      type="text"
                      id="rib"
                      name="rib"
                      value={formData.rib}
                      onChange={handleInputChange}
                      placeholder="Enter your RIB"
                      required
                    />
                    <div className={`validation-message ${ribValidation.isValid ? 'valid' : 'invalid'}`}>
                      <i className={`fas ${ribValidation.isValid ? 'fa-check-circle' : 'fa-exclamation-circle'}`}></i>
                      {ribValidation.message || 'Enter your RIB number'}
                    </div>
                    {errors.rib && (
                      <div className="validation-message invalid">
                        <i className="fas fa-exclamation-circle"></i>
                        {errors.rib}
                      </div>
                    )}
                  </div>

                  <div className="form-group">
                    <label htmlFor="bank">
                      <i className="fas fa-landmark"></i>
                      Bank *
                    </label>
                    <input
                      type="text"
                      id="bank"
                      name="bank"
                      value={formData.bank}
                      onChange={handleInputChange}
                      placeholder="Your bank name"
                      required
                    />
                    {formData.bank && (
                      <div className="validation-message valid">
                        <i className="fas fa-check-circle"></i>
                        Bank entered
                      </div>
                    )}
                  </div>
                </div>
              </div>
            </div>

            {/* Security */}
            <div className="settings-section">
              <div className="section-header">
                <h3 className="section-title">
                  <i className="fas fa-shield-alt"></i>
                  Security
                </h3>
                <p className="section-description">
                  Change your password
                </p>
              </div>

              <div className="settings-form">
                <div className="form-grid">
                  <div className="form-group">
                    <label htmlFor="currentPassword">
                      <i className="fas fa-lock"></i>
                      Current Password
                    </label>
                    <input
                      type="password"
                      id="currentPassword"
                      name="currentPassword"
                      value={formData.currentPassword}
                      onChange={handleInputChange}
                      placeholder="Current password"
                    />
                  </div>

                  <div className="form-group">
                    <label htmlFor="newPassword">
                      <i className="fas fa-key"></i>
                      New Password
                    </label>
                    <input
                      type="password"
                      id="newPassword"
                      name="newPassword"
                      value={formData.newPassword}
                      onChange={handleInputChange}
                      placeholder="New password"
                    />
                    {errors.newPassword && (
                      <div className="validation-message invalid">
                        <i className="fas fa-exclamation-circle"></i>
                        {errors.newPassword}
                      </div>
                    )}
                  </div>

                  <div className="form-group">
                    <label htmlFor="confirmPassword">
                      <i className="fas fa-redo"></i>
                      Confirm Password
                    </label>
                    <input
                      type="password"
                      id="confirmPassword"
                      name="confirmPassword"
                      value={formData.confirmPassword}
                      onChange={handleInputChange}
                      placeholder="Confirm password"
                    />
                    {errors.confirmPassword && (
                      <div className="validation-message invalid">
                        <i className="fas fa-exclamation-circle"></i>
                        {errors.confirmPassword}
                      </div>
                    )}
                  </div>
                </div>

                {/* Password strength indicator */}
                {formData.newPassword && (
                  <div className="password-strength">
                    <div className="strength-bar">
                      <div 
                        className={`strength-fill ${passwordStrength.class}`}
                        style={{ width: `${passwordStrength.strength}%` }}
                      ></div>
                    </div>
                    <div className="strength-text">
                      <i className="fas fa-shield-alt"></i>
                      Strength: {passwordStrength.text}
                      {passwordStrength.feedback && ` - ${passwordStrength.feedback}`}
                    </div>
                  </div>
                )}

                {/* Password requirements */}
                <div className="password-requirements">
                  <h5>
                    <i className="fas fa-info-circle"></i>
                    Security requirements:
                  </h5>
                  <ul>
                    <li>Minimum 8 characters</li>
                    <li>At least one uppercase letter</li>
                    <li>At least one lowercase letter</li>
                    <li>At least one number</li>
                    <li>At least one special character</li>
                  </ul>
                </div>
              </div>
            </div>

            {/* Actions */}
            <div className="form-actions">
              <button 
                type="button" 
                className="cancel-btn"
                onClick={handleCancel}
                disabled={isLoading || ocrLoading}
              >
                <i className="fas fa-times"></i>
                Cancel
              </button>
              
              <button 
                type="submit" 
                className="save-btn"
                disabled={isLoading || ocrLoading}
              >
                {isLoading ? (
                  <>
                    <i className="fas fa-spinner fa-spin"></i>
                    Saving...
                  </>
                ) : (
                  <>
                    <i className="fas fa-save"></i>
                    Save Changes
                  </>
                )}
              </button>
            </div>
          </form>
        </div>
      </div>
    </div>
  );
};

export default Settings;