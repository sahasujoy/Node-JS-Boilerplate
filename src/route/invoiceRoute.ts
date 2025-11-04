import { Router } from 'express';
import InvoiceController from '../controllers/InvoiceController';
import InvoiceValidator from '../validator/InvoiceValidator';

/*
 * Add Date: 14th June, 2023
 * Modification Date: 14th June, 2023
 * Change By: sahasujoy
 * Define {InvoiceFolderController} route controller here
 */
const router = Router();
/// All Controller
const invoiceController = new InvoiceController();

/// All Validation
const invoiceValidator = new InvoiceValidator();

router.get('/details', invoiceController.invoiceDetailsInformationData);

router.post('/create', invoiceValidator.invoiceCreateValidator, invoiceController.createInvoice);

export default router;
