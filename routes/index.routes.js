const router = require('express').Router()
const customerRoutes = require('./customer.routes')
const AddressRoutes = require('./address.routes')
const regionRoutes = require('./region.routes')
const water_prdRoutes = require('./wtr_prd.routes')

router.use('/customer', customerRoutes)
router.use('/address', AddressRoutes)
router.use('/district', regionRoutes)
router.use('/volume', water_prdRoutes)

module.exports = router