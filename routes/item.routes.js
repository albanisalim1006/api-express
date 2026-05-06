const express = require('express')
const router = express.Router()

const itemController = require('../controllers/item.controller')
const upload = require('../middleware/upload')
const item = require('../models/item')


//route httpmethod('/path', middleware, controller)
//prefix route didefinisikan di app.js 

router.post('/', upload.single('image'), itemController.createItem)
router.get('/', itemController.getItem);
//path dinamis pake (:) buat diambil req.params
router.get('/:id', itemController.showItem);
router.put('/:id', upload.single('image'), itemController.updateItem);
router.delete('/:id', itemController.deleteItem);


module.exports = router