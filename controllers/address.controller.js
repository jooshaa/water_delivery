const pool = require("../config/db")
// const {DeviceDetector} = require('node-device-detector');
// const {DeviceHelper} = require('node-device-detector/helper');

// const detector = new DeviceDetector({
//   clientIndexes: true,
//   deviceIndexes: true,
//   osIndexes: true,
//   deviceAliasCode: false,
//   deviceTrusted: false,
//   deviceInfo: false,
//   maxUserAgentSize: 500,
// });

const createAddress = async (req, res) => {

    try {
        const values = [
            req.body.name,
            req.body.address,
            req.body.location,
            req.body.customer_id,
            req.body.district_id
        ]
        if (values.length < 5) {
            return res.status(400).json({
                message: "unfilled field"
            })
        }

        const query = `INSERT INTO address (name, address, location, customer_id, district_id )
    VALUES ($1, $2, $3, $4, $5)`

        const results = await pool.query(query, values)
        res.status(201).send({
            message: "New address added",
            data: results.rows[0],
        });
    }
    catch (err) {
        res.status(400).json({
            message: err.message
        })
    }

}


const getAddress = async (req, res) => {
    
    try{
        // const userAgent = req.headers["user-agent"];
        // console.log(userAgent);
        // const result = detector.detector(userAgent)
        // console.log(result);
        
        // console.log(DeviceHelper.isIOS(result));
        // console.log(DeviceHelper.isMobile(result));
        // console.log(DeviceHelper.isBrowser(result));
        // console.log(DeviceHelper.isDesktop(result));
        
        
        const query = `SELECT * from address`
        const results = await pool.query(query)

        res.json({
            message: "Got info",
            data: results.rows
        })
    }
    catch(err){
        res.status(400).json({
            error: err.message
        })
    }

    
}


const updateAddress = async (req, res) => {

    try {
        const values = [
            req.body.name,
            req.body.address,
            req.body.location,
            req.body.customer_id,
            req.body.district_id,
            req.params.id
        ]
        if (values.length < 5) {
            return res.status(400).json({
                message: "unfilled field"
            })
        }

        const query = `UPDATE address 
        SET name=$1, address=$2, location=$3,
        customer_id=$4, district_id=$5 
        WHERE id=$6 RETURNING*`

        const results = await pool.query(query, values)
        res.status(201).send({
            message: "New address updated",
            data: results.rows[0],
        });
    }
    catch (err) {
        res.status(400).json({
            message: err.message
        })
    }

}


const deleteAddress = async (req, res) => {
    try {
        const { id } = req.params;

        const result = await pool.query(`DELETE FROM address WHERE id = $1 RETURNING *`, [id]);

        if (result.rows.length === 0) {
            return res.status(404).json({ message: "not found" });
        }

        res.status(200).json({
            message: "deleted successfully",
            data: result.rows[0],
        });
    } catch (err) {
        console.error(err);
        res.status(500).json({ error: err.message });
    }
};



module.exports = { 
    createAddress,
    getAddress,
    updateAddress,
    deleteAddress,
}