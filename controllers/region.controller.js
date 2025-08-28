const pool = require('../config/db')


const addDistrict = async (req, res)=>{
    try{
        const {name} = req.body

        const newdistrict = await pool.query(
            `
            INSERT INTO district (name)
            VALUES ($1) RETURNING *
            `,
            [name]
        );
        console.log(newdistrict.rows)
        res.status(201).send({
            message:"New district added",
            data: newdistrict.rows[0],
        });
    }
    catch(err){
        console.log(err);
        res.status(500).json({
            error: err.message
        })
        
    }
};

const getDistrict = (req, res) => {
  const query = 'SELECT * FROM district';

  pool.query(query, (error, results) => {
    if (error) {
      console.error(error);
      return res.status(500).json({ error: error.message });
    }

    res.status(200).json({
      message: 'get successfully',
      data: results.rows,
    });
  });
};



const updateDistrict = (req, res) => {
    const { id } = req.params;
    const { name } = req.body;

    if (!name) {
        return res.status(400).json({ message: "unfilled" });
    }

    const query = `
        UPDATE district SET name = $1 WHERE id = $2 RETURNING *`;

    const values = [name, id];

    pool.query(query, values, (err, result) => {
        if (err) {
            console.error(err);
            return res.status(400).json({ error: err.message });
        }

        if (result.rows.length === 0) {
            return res.status(404).json({ message: "not found" });
        }

        res.status(200).json({
            message: "updated successfully",
            data: result.rows[0],
        });
    });
};




const deleteDistrict = async (req, res) => {
    try {
        const { id } = req.params;

        const result = await pool.query(`DELETE FROM district WHERE id = $1 RETURNING *`, [id]);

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
    addDistrict,
    getDistrict,
    deleteDistrict,
    updateDistrict,
}