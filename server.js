import express from 'express'
import mongoose from 'mongoose'
import morgan from 'morgan'
import 'dotenv/config'

// an object is created on MongoDB when its submitted 
import Dog from './models/dog.js'

const app = express()

console.log(process.env)

app.listen(3000, () => console.log('Server is running on port 3000'))

// * Middleware 
app.use(morgan('dev'))
app.use(express.urlencoded())

// CSS 
app.use(express.static('public'));

// * Routes 

// Render home page 
app.get('/', (req, res) => {
    res.render('index.ejs')
})

// Render the new page 
app.get('/dogs/new', (req, res) => {
    res.render('dogs/new.ejs')
})

// Create show route 

app.get('/dogs/:dogId', async (req, res) => {
    const foundDog = await Dog.findById(req.params.dogId)
    res.render('dogs/show.ejs', { dog: foundDog})
})

// Create route for Create a new dogspot form 
app.post('/dogs', async (req, res) => {
    try {
        const newDog = await Dog.create(req.body)
    console.log(newDog)
    res.redirect(`/dogs/${newDog._id}`)
    } catch (error) {
        console.log('Unable to render', error)
    }
})

// Create index page to display all dogs
app.get('/dogs', async (req, res) => {
    const allDogs = await Dog.find();
    console.log(allDogs)
    res.render('dogs/index.ejs', { dogs: allDogs})
})

// connect to MongoDb via Mongoose
const connect = async () => {
    try {
        await mongoose.connect(process.env.MONGODB_URI)
        console.log('😀 Database connection established')
    } catch (error) {
        console.log('🚨 Error!', error)
    }
}

connect()