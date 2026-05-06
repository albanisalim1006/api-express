const express = require('express');
const router = express.Router();

const upload = require('../middleware/upload')
const loanController = require('../controllers/loan.controller');
const returnController = require('../controllers/return.controller');

//karna post dan put/patch sudah terikt dengan middleware upload, jd meskipun tidak ada gamba upload 
// di post, tetp ditambahkan tapi kosong : none()
// none() ditambahkan selalu di post dan di put patch

router.post('/', upload.none(), loanController.createLoan);
router.get('/', loanController.getLoans);
// /loan/:id/return : dari detail peminjaman terkait, lakukan return
router.post('/:id/return', upload.none(), returnController.createReturn);


module.exports = router