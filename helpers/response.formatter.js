const { response } = require("express");

//ngeformat struktur yang akan muncul di json nya

module.exports = {
    //response : key object yg akan dipanggil pas export/require di file lain
    response: (status, message, data) => {
        if (data) {
            // kalau responsenya ada data
            return {
                status: status,
                message: message,
                data: data,
            }
        }else {
            //kalau response gaada data (misal error) hasil di postmanya jgn kirim ket data ke jsonya
            return {
                status: status,
                message: message,
            }
        }
    }
}