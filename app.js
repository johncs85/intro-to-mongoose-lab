const Customer = require('./models/customer.js')
const prompt = require('prompt-sync')();
const dotenv = require('dotenv')
dotenv.config()
const mongoose = require('mongoose')

const connect = async () => {
    await mongoose.connect(process.env.MONGODB_URI)
    // console.log('Connected to MongoDB')

    // holds functions to run
    await runQueries()

    await mongoose.disconnect()
    // console.log('Disconnected from MongoDB')

    process.exit()
}

const runQueries = async () => {
    // console.log("----------- Running queries -----------")
    // await createCustomer()
    // await allCustomers()
    // await updateCustomer()
    // await deleteCustomer()
    await menu()

}

connect()

// -------------------- Functions ---------------------------


const menu = async () => {
    let exit = false

    const options = [
        'Create a customer', 'View all customers',
        'Update a customer', 'Delete a customer',
        'Quit'
    ]
    console.log(`\n=========================================`)
    console.log(`Welcome to the CRM`)
    console.log(`=========================================\n`)


    while (!exit) {
        console.log(`\nWhat would you like to do?\n`)

        options.forEach((option, idx) => console.log(`${idx + 1}. ${option}`))

        const choice = parseInt(prompt(`Enter number of action to Run(eg: 1):  `))

        switch (choice) {
            case 1:
                await createCustomer()
                break;
            case 2:
                await allCustomers()
                break;
            case 3:
                await updateCustomer()
                break;
            case 4:
                await deleteCustomer()
                break;
            case 5:
                console.log(`Goodbye!.....`)
                mongoose.connection.close()
                exit = true
                break;
            default:
                console.log(`Enter a valid integer`)
                break;
        }
    }
}

const createCustomer = async () => {
    const name = prompt('Enter customer Name: ')
    const age = prompt('Enter customer Age: ')

    customerData = {
        name: name,
        age: age
    }

    try {
        const customer = await Customer.create(customerData)
        console.log('Created Customer:', customer)

    } catch (error) {
        console.log(`Creating customer ${name} was unsuccessful!`, error)
    }

}

const allCustomers = async () => {
    try {
        const customers = await Customer.find({}).select(["name", "age"])
        customers.forEach((customer) => {
            console.log(`id: ${customer.id} -- Name: ${customer.name}, Age: ${customer.age}`)
        })
    } catch (error) {
        console.log("Hmm..Something went wrong!", error)
    }
}

const updateCustomer = async () => {
    console.log(`Below is a list of Customers`)
    await allCustomers()
    console.log('')
    console.log('Copy and paste the id of the customer you would like to update here:')
    const inputId = prompt('')
    const id = inputId
    const name = prompt('Enter customer Name: ')
    const age = prompt('Enter customer Age: ')

    try {
        const customer = await Customer.findByIdAndUpdate(
            id,
            {
                name: name,
                age: age
            },
            { new: true }
        )
        console.log(`customer with id: ${id} was successfully updated!`)
        console.log('')
        await allCustomers()
    } catch (error) {
        console.log(`Update Error. Something went wrong!`)

    }
}

const deleteCustomer = async () => {
    console.log(`Below is a list of Customers`)
    await allCustomers()
    console.log('')
    console.log('Copy and paste the id of the customer you would like to update here:')
    const inputId = prompt('')
    const id = inputId

    try {
        const customer = await Customer.findByIdAndDelete(id)
        console.log(`customer with id: ${id} was successfully deleted!`)
        console.log('')
        await allCustomers()

    } catch (error) {
        console.log("Delete Unsuccessful. Something went wrong!", error)
    }
}

