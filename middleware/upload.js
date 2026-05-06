const multer = require("multer")
//path : agar bisa mengakses folder file project
const path = require("path")

//proses upload multer disimpan di middleware karena:
//middleware : penghubung (route - middleware - controller)
//sblm file di akses oleh controller, oleh middleware di proses dulu agar bisa/siap digunakan

const storage = multer.diskStorage({
  destination: function (req, file, cb) {
    //file yg diupload akan disimpan di folder project ini bagian uploads
    cb(null, path.join(__dirname, '../uploads'))
  },
  filename: function (req, file, cb) {
    const uniqueSuffix = Date.now() + '-' + Math.round(Math.random() * 1E9)
    //ngambil .jpg/.png dari nama asli file
    const ext = path.extname(file.originalname);
    //uniqueSuffix isinya nama file random, ext isinya .jpg jadi perlu digabung
    //nama input dari postmnan : image, jadi file.fieldname = image
    const name = file.fieldname + '-' + uniqueSuffix + ext;
    cb(null, name)
  }
})

module.exports = multer({ storage: storage})