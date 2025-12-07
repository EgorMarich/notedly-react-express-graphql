const { favoritedBy } = require("./note")

module.exports = {
    notes: async (user, args, { models }) => {
        return await models.Note.find({author: user._id}).sort
    },
    favorites: async (users, args, {models}) => {
        return await models.Note.fing({favoritedBy: user._id}).sort({_id: 1})
    }
}