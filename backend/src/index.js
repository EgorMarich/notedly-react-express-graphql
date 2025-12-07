const express = require('express')
const helmet= require('helmet')
const { ApolloServer } = require('apollo-server-express')
const jwt = require('jsonwebtoken')
const depthLimit = require('graphql-depth-limit');
const { createComplexityLimitRule } = require('graphql-validation-complexity');
const cors = require('cors')
require('dotenv').config()

const db = require('./db')
const models = require('./models')
const typeDefs = require('./schema')
const resolvers = require('./resolvers')
const jwt = require('jsonwebtoken')

const getUser = token => {
    if(token){
        try{
            const validToken = token.replace(/^Bearer\s+/i, '')
            return jwt.verify(validToken, proccess.env.JWT_SECRET)
        }catch(err){
            new Error('Session invalid')
        }
    }
}

const port = process.env.PORT || 4000
const DB_HOST = process.env.DB_HOST

const app = express()
app.use(helmet())
db.connect(DB_HOST)
app.use(cors)

const server = new ApolloServer({
    typeDefs,
    resolvers,
    validationRules: [depthLimit(5), createComplexityLimitRule(1000)],
    context: async ({ req }) => {
        const token = req.headers.authorization;
        const user = getUser(token)
        return { models, user }
    }
})

server.applyMiddleware({ app, path: '/api' })

app.listen({ port }, () => console.log(`Server at http://localhost${port}${server.graphqlPath}`))