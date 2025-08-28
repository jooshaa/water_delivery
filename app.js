const express = require('express');
const config = require('config');
const mainRoute = require("./routes/index.routes")

const app = express();
app.use(express.json());

app.use('/api', mainRoute)

const PORT = config.get('port')



async function start() {
    try{
        app.listen(PORT, ()=>{
            console.log(`server started at: http://localhost:${PORT}`);
        })
    }catch(err){
        console.log(err);
    }
}

start();