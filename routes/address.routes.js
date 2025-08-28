const router = require('express').Router()

const {
    createAddress,
    getAddress,
    updateAddress,
    deleteAddress,

} = require('../controllers/address.controller')


router.post('/', createAddress)
router.get('/', getAddress)
router.patch('/:id', updateAddress)
router.delete('/:id', deleteAddress)


module.exports = router