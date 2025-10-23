import mongoose from 'mongoose'

const dogSchema = new mongoose.Schema({ name: {type: String},
    breed: {type: String},
    age: {type: Number},
    spottedWhere: {type: String}
})

const Dog = mongoose.model('Dog', dogSchema)

export default Dog