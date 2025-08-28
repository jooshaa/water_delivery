const {createVolume, getWater_volume} = require("../controllers/wtr_prd.controller")

const router = require('express').Router()


router.post('/', createVolume)
router.get('/', getWater_volume)


module.exports = router