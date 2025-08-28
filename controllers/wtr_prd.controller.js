const pool = require('../config/db')


const createVolume = async (req, res) =>{
    const values = [
        req.body.name,
        req.body.volume,
        req.body.price
    ]
    const query = `INSERT INTO water_volume(name, volume, price)
    VALUES ($1, $2, $3)`
   
    try{
        const results = await pool.query(query, values)
        res.status(201).json({
            message: 'successfully created',
            data: results.rows[0]
        })
    }
    catch(err){
        res.status(400).json({
            message: "error in creating",
            error: err.message
        })
    }
   
}

const getWater_volume = async(req, res)=>{
  const query = 'SELECT * FROM water_volume';

  pool.query(query, (error, results) => {
    if (error) {
      console.error(error);
      return res.status(500).json({ error: error.message });
    }

    res.status(200).json({
      message: 'got successfully',
      data: results.rows,
    });
  });
};

module.exports = {
    createVolume,
    getWater_volume
}