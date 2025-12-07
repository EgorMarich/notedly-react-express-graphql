const mongoose = require('mongoose')

module.exports = {
    connect: DB_HOST => {
        mongoose.connection.on('error', err => {
            console.error(err)
            console.log('connection')
            process.exit()
        })
    },

    close: () => {
        mongoose.connection.close()
    }
}