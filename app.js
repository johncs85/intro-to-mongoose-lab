const Customer = require('./models/customer.js')
const prompt = require('prompt-sync')();
const dotenv  = require('dotenv')
dotenv.config()
const mongoose = require('mongoose')

const connect = async () => {
    await mongoose.connect(process.env.MONGODB_URI)
    console.log('Connected to MongoDB')

    // holds functions to run
    await runQueries()

    await mongoose.disconnect()
    console.log('Disconnected from MongoDB')

    process.exit()
}

const runQueries = async () => {
    console.log("----------- Running queries -----------")

}

connect()

// -------------------- Functions ---------------------------


const username = prompt('What is your name? ');

console.log(`Your name is ${username}`);

