import Customer from "../models/CustomerModel";
import { Request, Response } from "express";

class CustomerController{
    async getAllCustomer(req: Request, res : Response){
       const customers = await Customer.find();
       res.status(200).json(customers);
    }

    async getCustomerById(req:Request, res:Response){
        const customerId = req.params.id;
        const customer = await Customer.findById(customerId);
        res.status(200).json(customer);
    }

    async createCustomer(req: Request, res: Response) {
        const {name, age, email} = req.body;
        const newCustomer = new Customer({name, age, email});
        await newCustomer.save();
        res.status(201).json(newCustomer);
    }

    async deleteCustomer(req: Request, res: Response) {
        const customerId = req.params.id;
        const customers = await Customer.findByIdAndDelete(customerId)
    }

    async updateCustomer(req: Request, res: Response){
        const customerId = req.params.id;
        const {name, age, email} = req.body;
        const updatedCustomer = await Customer.findByIdAndUpdate(customerId, {name, age, email})
        res.status(201).json(updatedCustomer);
    }
}   

export default CustomerController;

