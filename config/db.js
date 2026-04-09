const mysql = require('mysql');

const connDb = mysql.createConnection({
    host: 'localhost',
    user: 'root',
    password: '',
    database: 'resto'
});

connDb.connect((err) => {
    if(err) throw err;
    console.log('Database Connected');
});

module.exports = connDb;
