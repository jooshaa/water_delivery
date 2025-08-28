const { addDistrict, getDistrict, updateDistrict, deleteDistrict } = require('../controllers/region.controller')

const router = require('express').Router()

router.post("/", addDistrict)
router.get("/", getDistrict)
router.patch('/:id', updateDistrict)
router.delete('/:id', deleteDistrict)

module.exports = router