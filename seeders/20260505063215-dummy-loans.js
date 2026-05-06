'use strict';
const { updateItem } = require('../controllers/item.controller');
const { Item } = require('../models');

/** @type {import('sequelize-cli').Migration} */
module.exports = {
  async up (queryInterface, Sequelize) {
    //ambil data item semua, untuk akses id nya buat FK item_id
    const items = await Item.findAll();
    //loop sebanyak 20 data
    let dummyData = [];
    for (let index = 1; index <= 20; index++) {
      //mengambil secara acak id dari data item
      const itemId = items[Math.floor(Math.random()*items.length)];
      //math.random : menghasilkan angka 0-1 (termasuk desimal), item.length: itung jumlah item
      //contoh : hail random 0.5, length itemsnya 3
      // 0.5 * 3 = 1.5, kemudian di math.floor dimbil angkka sblm koma = 1jd item_id atau 0.9 * 3 = 2.7 jd item_idnya 2 atau 1 * 3 = 3 jd item_idnya 3
      let data = {
        item_id : itemId.id,
        name:`Peminjam ke ${index}`,
        total_item: 1,
        date: new Date(),
        createdAt: new Date(),
        updatedAt: new Date()
      }
      dummyData.push(data);//simpan data ke array
    }
    //array di insert
    await queryInterface.bulkInsert('Loans',dummyData);
  },

  async down (queryInterface, Sequelize) {
    await queryInterface.bulkDelete('Loans', null, {})
  }
};
