const { addCustomer,
        updateCustomer, 
        getCustomer, 
        deleteCustomer
 } = require('../controllers/customer.controller')

const router = require('express').Router()

router.post('/', addCustomer);
router.get('/', getCustomer);
router.patch('/:id', updateCustomer);
router.delete("/:id", deleteCustomer);

module.exports = router