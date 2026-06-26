const mongoose = require('mongoose')

function ConnectDB(url) {
    mongoose.connect(url).then(res=>console.log('---Connected to DB---')).catch(err=> console.error(err))
}

module.exports = ConnectDB