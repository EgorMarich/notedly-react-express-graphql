const { AuthenticationError, ForbiddenError } = require("apollo-server-express")

module.exports = {
    newNote: async (parent, args, { models, user }) => {
        if(!user){
            throw new AuthenticationError('Ошибка аунтификации')
        }

        return await models.Note.create({
            content: args.content,
            author: mongoose.Types.ObjectId(user.id),
            favoriteCount: 0
        })
    },

    deleteNote: async (parent, { id }, { models, user }) => {
        if(!user){
            throw new AuthenticationError('Ошибка аунтификации')
        }

        const note = await models.Note.findById(id)

        if(note && String(note.author) !== user.id){
            throw new ForbiddenError('У вас недостаточно прав на удаление данной заметки')
        }

        try{

            await note.remove()
            return true
        }catch(err){
            return false
        }
    },


    updateNote: async (parent, {content, id}, {models, user}) => {

        if(!user){
            throw new AuthenticationError('Ошибка аунтификации')
        }

        const note = await models.Note.findById(id)

        if(note && String(note.author) !== user.id){
            throw new ForbiddenError('У вас недостаточно прав на обнавления данной заметки')
        }

        return await models.Note.findOneAndUpdate(
            {
                _id: id
            },
            {
                $set:{
                    content
                }
            },
            {
                new: true
            }
        );
    },

    signUp: async (parent, { username, email, password }, { models }) => {
        email = email.trim().toLowerCase()
        const hashed = await bcrypt.hash(password, 10)
        const avatar = gravatar(email)
        try{
            const user = await models.User.create({
                username,
                email,
                avatar,
                password: hashed
            })

            return jwt.sign({ id: user._id }, process.env.JWT_SECRET)
        }catch(err){
            throw new Error('Ошибка создания аккаунта')
        }
    },

    signin: async (parent, { username, email, password}, { models }) => {
        if(email){
            email = email.trim().toLowerCase()
        }

        const user= await models.User.findOne({
            $or: [{email}, { username }]
        })

        if(!user){
            throw new AuthenticationError('Ошибка авторизации')
        }

        const valid = await bcrypt.compare(password, user.password)
        if(!valid){
            throw new AuthenticationError('Ошибка авторизации')
        }

        return jwt.sign({ id: user._id }, process.env.JWT_SECRET)
    },

    toogleFavorite: async(parent, {id}, {models, user}) => {
        if(!user){
        throw new AuthenticationError('Ошибка авторизации')
        }

        let noteCheck = await models.Note.findById(id)
        const hashUser= noteCheck.favoriteBy.indexOf(user.id)

         if (hashUser >= 0) {
            return await models.Note.findByIdAndUpdate(
                id,
                {
                $pull: {
                    favoritedBy: mongoose.Types.ObjectId(user.id)
                },
                $inc: {
                    favoriteCount: -1
                }
             },
            {
              new: true
            }
          );
        }else{
            return await models.Note.findByIdAndUpdate(
                id, 
                {
                    $push: {
                        favoriteBy: mongoose.Types.ObjectId(user.id)
                    },
                    $inc: {
                        favoriteCount: 1
                    }
                },
                {
                    new: true
                }
            )
        }

        }

}