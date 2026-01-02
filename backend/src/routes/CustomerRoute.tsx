import { Router } from "express";
import CustomerController from "../controllers/CustomerController";

const router = Router();
const customerController = new CustomerController();

router.get("/", customerController.getAllCustomer)
router.post('/', customerController.createCustomer)
router.get('/:id', customerController.getCustomerById)
router.delete('/:id',customerController.deleteCustomer)
router.put('/:id', customerController.updateCustomer)


export default router;