const mysql = require('mysql2');
export const mysqlPool = mysql.createPool({
  host: 'localhost',
  user: 'root',
  database: '6700165_dit205',
});
