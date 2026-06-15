import express from 'express'
import dotenv from 'dotenv'
import { connectDB } from './config/db.js'
import todoRoutes from './routes/todo.route.js'
import path from 'path'

dotenv.config()

const app = express()
app.use(express.json())

const __dirname = path.resolve();

if (process.env.NODE_ENV === 'production') {
    app.use(express.static(path.join(__dirname, '/frontend/dist')))
    app.get('/{*splat}', (req, res) => {
        res.sendFile(path.resolve(__dirname, 'frontend', 'dist', 'index.html'))
    })
}

app.use('/api/todos', todoRoutes)

app.listen(5000, () => {
    connectDB()
    console.log('Server started at http://localhost:5000')
})