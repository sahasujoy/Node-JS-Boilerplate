/* eslint-disable no-param-reassign */
/* eslint-disable @typescript-eslint/no-shadow */
import httpStatus from 'http-status';
import { logger } from '../../config/logger';
import InvoiceDao from '../../dao/implementations/InvoiceDao';
import responseHandler from '../../helper/responseHandler';
import IInvoiceService from '../contracts/IInvoiceService';

export default class InvoiceService implements IInvoiceService {
    private invoiceDao: InvoiceDao;

    // Initialize dao in cosntructor
    constructor() {
        this.invoiceDao = new InvoiceDao();
    }

    /*
     * Add Date: 24th June, 2023
     * Modification Date: 24th June, 2023
     * Change By: sahasujoy
     * Title: Get Invoice Details information by invoice id  from invoiceDao .
     * Call findOneByWhere() from invoiceDao(data object)
     * Return: Json data
     */
    getInvoiceDetails = async (req) => {
        try {
            let message = 'Successfully found invoice details info';
            const where = { id: 1 };

            const attributes = ['id', 'name'];

            // Get all data from datatable with this method
            // const response = await this.invoiceDao.findOneByWhere(where, attributes);
            const response = await this.invoiceDao.getSpecificInvoiceWithContact(where, attributes);
            if (!response) {
                message = 'Invoice details data not found! Please Try again.';
                return responseHandler.returnError(httpStatus.BAD_REQUEST, message);
            }

            return responseHandler.returnSuccess(
                httpStatus.OK,
                'Successfully found invoice details info',
                response
            );
        } catch (e) {
            logger.error(e);
            return responseHandler.returnError(httpStatus.BAD_REQUEST, 'Something went wrong');
        }
    };

    /**
     * @sahasujoy
     * Comment: Create a new invoice.
     * @param req - The request object containing user information.
     * @returns A response object with folder data.
     */
    createInvoice = async (req) => {
        try {
            let message = 'INVOICE_CREATED_SUCCESSFULLY';

            // Check if the folder name already exists for the user
            const whereData = {
                name: req.body.name,
            };
            if (await this.invoiceDao.findOneByWhere(whereData)) {
                return responseHandler.returnError(
                    httpStatus.BAD_REQUEST,
                    'INVOICE_NAME_ALREADY_EXISTS'
                );
            }

            // Create the invoice with the provided data
            const invoiceBody = {
                name: req?.body?.name,
            };

            let invoiceData = await this.invoiceDao.create(invoiceBody);

            // Check if the folder creation was failed!
            if (!invoiceData) {
                message = 'INVOICE_CREATION_FAILED';
                return responseHandler.returnError(httpStatus.BAD_REQUEST, message);
            }

            invoiceData = invoiceData.toJSON();

            // Format the folder data to include only the necessary fields
            invoiceData = {
                id: invoiceData?.id,
                name: req?.body?.name,
            };

            return responseHandler.returnSuccess(httpStatus.CREATED, message, invoiceData);
        } catch (e) {
            logger.error(e);
            return responseHandler.returnError(httpStatus.BAD_REQUEST, 'Something went wrong');
        }
    };
}
