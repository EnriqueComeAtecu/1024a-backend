
import mysql, { type RowDataPacket, type Connection, type ResultSetHeader } from 'mysql2/promise';
import express, { type Response } from 'express';
import connection from './mysql_connection.js';
import MysqlErrorHandle from './mysql_error_handle.js';
const app = express()
app.use(express.json())
//Como cria uma rota no express?
interface IClientes extends RowDataPacket {
    id_clientes: number,
    nome: string,
    cidade: string,
    idade: number,
}
interface ICategoria extends RowDataPacket {
    id_categoria: number,
    nome: string,
}
interface IPedidos extends RowDataPacket {
    id_pedidos: number
    data_pedidos: Date,
    clientes_id_clientes: number,
}
interface IProdutos extends RowDataPacket {
    id_produtos: number,
    nome: string,
    preco: number,
    categoria_id_categoria: number,
}
interface IItensPedidos extends RowDataPacket {
    pedidos_id_pedidos: number,
    produtos_id_produtos: number,
    quantidade: number,
    id: number,
    nome: string,
}
/////////////////////////1-
// 1Crie uma rota '\cliente_data_pedido' que retorne os clientes e a data que os mesmos fizeram 
//o pedido. Para realizar isso, utilize o comando inner join para juntar as tabelas. 
//Utilize o banco de dados chamado  dbteremercado
/////SELECT nome,datapedido FROM clientes c 
//INNER JOIN pedidos p ON c.idclientes=p.clientes_idclientes



app.get("/cliente_data_pedido", async (req, res) => {
    try {
        const [dados, campos] =
            await connection.execute<any[]>(`SELECT nome, datapedido FROM 
            dbteremercado.clientes c INNER JOIN  
            dbteremercado.pedidos p ON c.id_clientes = p.clientes_id_clientes `)
        const resultado = dados.map((item) => ({
            id_pizza: item.id,
            nome_pizza: item.nome,
            tamanho_pizza: item.tamanho,
            preco_pizza: item.preco,
            data_criacao_pizza: item.data_criacao
        }));
        return resultado
        res.status(200).json(dados)
    } catch (err) {
        const mysqlErrorHandle = new MysqlErrorHandle(req, res)
        mysqlErrorHandle.validar()
    }
})


///////////////2
// 2 Crie uma rota chamada '\pedidos_2026' que retorne 
// idclientes, nome, cidade, idade,idpedidos,datapedido dos pedidos feitos no ano
// de 2026.

app.get("/pedidos_2026", async (req, res) => {
    try {
        const [dados, campos] =
            await connection.execute<any[]>(
                `SELECT clientes.id, clientes.nome, clientes.cidade, clientes.idade pedidos.idpedidos, 
                pedidos.data_pedidos FROM dbteremercado.clientes INNER JOIN dbteremercado.pedidos ON 
                WHERE data_pedido BEETWEEN "2026-01-01" AND "2027-01-01"`)
                const Res2026 = dados.map((item) =>({
                    id_clientes: item.id,
                    nome: item.nome,
                    cidade: item.cidade,
                    idade: item.idade,
                    id_pedidos: item.id_pedidos,
                    data_pedidos: item.data_pedidos
                }));
                return Res2026
        res.status(200).json(dados)
    } catch (err) {
        const mysqlErrorHandle = new MysqlErrorHandle(req, res)
        mysqlErrorHandle.validar()
    }
})


/////////////////////3
// // 3.Crie uma rota chamada '\quantidade_pedidos' que retorne 
// um json no formato '{quantidade_pedidos:100}' com a quantidade de pedidos cadastrados
// na tabela pedidos. USE O COMANDO COUNT(*) para contar as quantidades.

app.get("/quantidade_pedidos", async (req, res) => {
    try {
        const [dados, campos] =
            await connection.execute<any>('SELECT COUNT(quantidade) AS quantidade_pedidos FROM dbteremercado.itenspedidos')
                    const ResQuantidade = {
            quantidade_pedidos: dados[0].quantidade_pedidos
        };
        return ResQuantidade
        res.status(100).json(dados)
    } catch (err) {
        const mysqlErrorHandle = new MysqlErrorHandle(req, res)
        mysqlErrorHandle.validar()
    }
})


/////////////////////4
// 4 Crie uma rota chamada '\quantidade_pedidos_clientes' que retorne
// um json no formato '[{nome:"tere",quantidade_pedidos:1000}]' que retorne 
// todos os clientes e a quantidade de pedidos que cada cliente fez

app.get("/quantidade_pedidos_clientes", async (req, res) => {
    try {
        const [dados, campos] =
            await connection.execute<any[]>(`SELECT dbteremercado.clientes COUNT
            (clientes.nome, itenspedidos.quantidade) AS Nome, quantidade
             FROM dbteremercado.itenspedidos`)
        const ResQuantidadeCP = dados.map((item) => ({
            nome: item.nome,
            quantidade_pedidos: item.quantidade_pedidos
        }));
            return ResQuantidadeCP
            res.status(1000).json(dados)
    } catch (err) {
        const mysqlErrorHandle = new MysqlErrorHandle(req, res)
        mysqlErrorHandle.validar()
    }
})


app.listen(8000, () => {
    console.log("Iniciando o servidor na porta 8000")
})
