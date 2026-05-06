const jwt = require('jsonwebtoken')
const { response } = require('../helpers/response.formatter')
const { auth_secret } =require('../config/base.config')

module.exports = {
    //next : parameter untu melanjutkan req. kalau udah dicek middlewarenya melanjutkan ke controller pake next
    checkToken: async (req, res, next) => {
        //token diambil dari header
        const token = req.header("Authorization");
        if (!token) {
            // 401: err untuk pengguna yang blm login (unauthorized)
            return res.status(401).json(response(401, "unauthorized", "please login and try again!"));
        }
        try {
            const check = jwt.verify(token, auth_secret); ///cek token aktif atau engga (blm expired)
            //karena nanti pengguna perlu data identitas pengguna (userid atau yang lain), panggil pyload yg dikirim jwt.sign()
            //di logincontroller dan simpn di req.
            //data payload tersimpan di const check (hasil verify) data payload yg di jwt.sign {userID, name,email}
            req.user = check;
            next();//lanjutkan proses routing yg diminta
        } catch (error) {
            //jika terjadi error, ini hubungannya dengan token, jd kasi 401(suruh login lagi)
            return res.status(500).json(response(500, "Server Error", error.message));
        }
    }
}