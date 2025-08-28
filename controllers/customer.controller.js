const pool = require('../config/db')


const addCustomer = async (req, res)=>{
    try{
        const {name, phone, email} = req.body

        const newCustomers = await pool.query(
            `
            INSERT INTO customers (name, phone, email)
            VALUES ($1, $2, $3) RETURNING *
            `,
            [name, phone, email]
        );
        console.log(newCustomers.rows)
        res.status(201).send({
            message:"New Customer added",
            data: newCustomers.rows[0],
        });
    }
    catch(err){
        console.log(err);
        res.status(500).json({
            error: err.message
        })
        
    }
};

const getCustomer = (req, res) => {
  const query = 'SELECT * FROM customers';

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



const updateCustomer = (req, res) => {
    const { id } = req.params;
    const { name, phone, email } = req.body;

    if (!name || !phone || !email) {
        return res.status(400).json({ message: "unfilled" });
    }

    const query = `
        UPDATE customers SET name = $1, phone = $2, email = $3 WHERE id = $4 RETURNING *`;

    const values = [name, phone, email, id];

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




const deleteCustomer = async (req, res) => {
    try {
        const { id } = req.params;

        const result = await pool.query(`DELETE FROM customers WHERE id = $1 RETURNING *`, [id]);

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
    addCustomer,
    getCustomer,
    deleteCustomer,
    updateCustomer,
}