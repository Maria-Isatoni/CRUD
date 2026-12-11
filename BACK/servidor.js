const express = require('express')

const conexao = require('./banco/bd.js') 


const porta = 3000

const servidor = express()

servidor.use(express.json())

servidor.use(express.urlencoded({extended:true}))

let array_country = [
    {
        "caixa_nome_produto":"Chapeu",
        "caixa_preco": 20000,
        "caixa_tamanho":"36",
        "caixa_cor": "preto",
        "caixa_marca":"Ariat"
    }
]


servidor.listen(porta,()=>{
    console.log('Servidor rodando!')
})

servidor.get("/ver_catalogo", async (req,res)=>{

      try {
        let sql = "SELECT * FROM produtos;"
        const [resultado] = await conexao.query(sql)
        
            //Se não tiver registros, retorna a mensagem "Nenhum Registro"
            if(resultado.length == 0){
                return res.status(200).json({"mensagem":"Nenhum registro"})
            }

            //SE houver pelo menos 1 registro, retorna eles
            return res.status(200).json(resultado)

        } catch (error) {
      console.log(`O erro foi ${error}`)

      }
})

servidor.get('/buscar_id', async (req,res)=>{
    try {
      
        const {id_buscado} = req.body

        let sql = `SELECT * FROM produtos WHERE id_produto = ?`

        const [resultado] = await conexao.query(sql,[id_buscado])

        if(resultado.length == 0){
            return res.status(200).json ({"mensagem":"Nenhum registro"})
        }

        return res.status(200).json (resultado)

    } catch (error) {
      console.log(error)  
    }
})

servidor.get("/ver_vendas", async (req,res)=>{

    let sql ="SELECT v.id_produto,v.quntidade_vendida, qtd, v.data_venda, v.valor, v.cliente, p.descricao FROM vendas v INNER JOIN produtos p ON p.id_produto = v.id_produto"

    const resultado = await conexao.query(sql)

    res.status(200).json(resultado)

})



servidor.post('/cadastrar_produto', async (req, res) => {
    const { descricao, categoria, preco, marca } = req.body


    if (descricao == "") {
        return res.send("Preencha a descrição do produto!")
    } else if (categoria == "") {
        return res.send("Preencha a categoria!")
    } else if (preco <= 0) {
        return res.send("Preencha um preço!")
    } else if (marca == "") {
        return res.send("Preencha a marca")
    }


    const sql = `INSERT INTO produtos (descricao,categoria,preco,marca) VALUES (?,?,?,?)`
    const [resultado] = await conexao.query(sql, [descricao, categoria, preco, marca])


    if (resultado.length == 0) {
        return res.json({ "mensagem": "Nenhum registro" })
    }
    res.status(200).json({ "mensagem": "Registro inserido!" })


})

servidor.post('/cadastrar_usuarios', async (req, res) => {
    const {nome, login, senha } = req.body


    if (nome == "") {
        return res.send("Preencha o seu nome:")
    } else if (login == "") {
        return res.send("Crie o seu login")
    } else if (senha == "") {
        return res.send("Crie sua senha:")
    }



    const sql = `INSERT INTO usuarios (nome, login, senha, tipo_criptografia) VALUES (?,?, SHA2(?,256),"SHA2-256")`


    const [resultado] = await conexao.query(sql, [nome, login, senha])


    if (resultado.length == 0) {
        return res.json({ "mensagem": "Não foi possível inserir" })
    }
    res.status(200).json({ "mensagem": "Usuário inserido!" })
})

servidor.post('/fale_conosco', async (req,res)=>{
    const {nome,email,data,msg} = req.body

    if(nome == ""){
        return res.send("Preencha o nome do usuario!")
    }else if(email == ""){
        return res.send("Preencha o email!")
    }else if(data == ""){
        return res.send("Preencha a data!")
    }else if(msg == ""){
        return res.send("Preencha a mensagem!")
    }
    let data_padrao_americano = data.substr(6,4) + "-" + data.substr(3,2) + "-" + data.substr(0,2)

    const sql = `INSERT INTO fale_conosco (nome,email,data_contato,mensagem) VALUES ('${nome}','${email}','${data_padrao_americano}','${msg}')`
    const [resultado] = await conexao.query(sql)

      if(resultado.length == 0){
              return res.json({"mensagem":"Nenhum registo"})
        }
        res.status(200).json({'mensagem':'Registro inserido!'})
        
})

// Usando parameterized query - Query com parâmetros

servidor.get('/query', async (req,res)=> {

    const {login, senha} = req.body
    try {
        
        let sql = `SELECT * FROM usuarios WHERE login = ? AND senha = ? `

        let [resultado] = await conexao.query(sql, [login, senha])

        if(resultado.length == 0){
            return res.send("Nenhum registro encontrado")
        }
        res.status(200).json({resultado})

    } catch (error) {
        console.log(error)
    }
})

servidor.delete("/deletar_produto",(req,res)=>{
    const deletar= req.body.apagar

    array_country.splice(deletar,)
    res.send("produto deletado!")
    res.send("Produto apagado!")
    
})

