const multer = require('multer');

// Simpan file di memori sementara (RAM) untuk diolah di controller
const storage = multer.memoryStorage();

const upload = multer({ 
  storage,
  limits: { fileSize: 3 * 1024 * 1024 } // Batasi 3MB
});

module.exports = upload;