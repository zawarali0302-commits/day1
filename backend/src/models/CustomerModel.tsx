import mongoose from 'mongoose';

const customerSchema = new mongoose.Schema({
    name: { type: String, require: true },
    age: { type: String, require: true },
    email: { type: String, require: true }
})

const Customer = mongoose.model("Customer", customerSchema);

export default Customer;