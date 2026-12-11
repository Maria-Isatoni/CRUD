const mysql = require('mysql2/promise')

//createPool

//createConnection

const conexao = mysql.createPool({
    host:"localhost",
    user:"root",
    password:"",
    port:3306,
    database:"loja",
    connectionLimit:10,
    queueLimit:0,
    waitForConnections:true

})

if(conexao.getConnection()){
console.log("Conectou no BD")
}else{
    console.log("Deu algum problema")
}

module.exports = conexao