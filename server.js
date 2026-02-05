const express = require("express");
const cors = require("cors");
const bodyParser = require("body-parser");
const Database = require("better-sqlite3");
const path = require("path");

const app = express();
const PORT = process.env.PORT || 3000;

app.use(cors());
app.use(bodyParser.json());
app.use(express.static("public"));

// Abre/cria o banco SQLite
const db = new Database("restaurante.db");
console.log("Conectado ao banco de dados SQLite");
initDatabase();

function initDatabase() {
  // Criação das tabelas
  db.exec(`
    CREATE TABLE IF NOT EXISTS garcons (
      id INTEGER PRIMARY KEY AUTOINCREMENT,
      nome TEXT NOT NULL,
      ativo INTEGER DEFAULT 1
    );

    CREATE TABLE IF NOT EXISTS mesas (
      id INTEGER PRIMARY KEY AUTOINCREMENT,
      numero INTEGER UNIQUE NOT NULL,
      status TEXT DEFAULT 'livre'
    );

    CREATE TABLE IF NOT EXISTS produtos (
      id INTEGER PRIMARY KEY AUTOINCREMENT,
      nome TEXT NOT NULL,
      preco REAL NOT NULL,
      categoria TEXT
    );

    CREATE TABLE IF NOT EXISTS comandas (
      id INTEGER PRIMARY KEY AUTOINCREMENT,
      mesa_numero INTEGER NOT NULL,
      garcom_id INTEGER NOT NULL,
      data_abertura TEXT NOT NULL,
      data_fechamento TEXT,
      forma_pagamento TEXT,
      total REAL DEFAULT 0,
      status TEXT DEFAULT 'aberta',
      FOREIGN KEY (garcom_id) REFERENCES garcons(id)
    );

    CREATE TABLE IF NOT EXISTS itens_comanda (
      id INTEGER PRIMARY KEY AUTOINCREMENT,
      comanda_id INTEGER NOT NULL,
      produto_id INTEGER NOT NULL,
      quantidade INTEGER NOT NULL,
      preco_unitario REAL NOT NULL,
      observacao TEXT,
      FOREIGN KEY (comanda_id) REFERENCES comandas(id),
      FOREIGN KEY (produto_id) REFERENCES produtos(id)
    );
  `);

  // Seed de garçons
  const garconsCount = db
    .prepare("SELECT COUNT(*) as count FROM garcons")
    .get();
  if (garconsCount.count === 0) {
    const insertGarcom = db.prepare("INSERT INTO garcons (nome) VALUES (?)");
    ["Duda", "Lívia", "Érica", "Diogo", "Junior"].forEach((nome) =>
      insertGarcom.run(nome),
    );
  }

  // Seed de mesas
  const mesasCount = db.prepare("SELECT COUNT(*) as count FROM mesas").get();
  if (mesasCount.count === 0) {
    const insertMesa = db.prepare("INSERT INTO mesas (numero) VALUES (?)");
    for (let i = 1; i <= 25; i++) insertMesa.run(i);
  }

  // Seed de produtos (mantive sua lista)
  const produtosCount = db
    .prepare("SELECT COUNT(*) as count FROM produtos")
    .get();
  if (produtosCount.count === 0) {
    const produtos = [
      // ALMOÇO EXECUTIVO
      [
        "01 - Contra Filé, arroz, feijão, farofa, salada e fritas",
        35.0,
        "Almoço Executivo",
      ],
      [
        "02 - Contra Filé à Milanesa, arroz, feijão, farofa, salada e fritas",
        38.0,
        "Almoço Executivo",
      ],
      [
        "03 - Filé de Frango, arroz, feijão, farofa, salada de legumes e fritas",
        32.0,
        "Almoço Executivo",
      ],
      [
        "04 - Filé de Frango à Milanesa, arroz, feijão, salada e fritas",
        35.0,
        "Almoço Executivo",
      ],
      [
        "05 - Linguiça Mineira, arroz, feijão, farofa e couve",
        32.0,
        "Almoço Executivo",
      ],
      [
        "06 - Filé de Peixe, arroz, feijão, farofa, salada e fritas",
        37.0,
        "Almoço Executivo",
      ],
      [
        "07 - Posta de Peixe, arroz, feijão, farofa, salada e fritas",
        37.0,
        "Almoço Executivo",
      ],
      [
        "08 - Omelete, arroz, feijão, farofa, salada e fritas",
        32.0,
        "Almoço Executivo",
      ],
      ["09 - Carré, arroz, feijão, farofa e couve", 32.0, "Almoço Executivo"],
      ["10 - Feijoada, arroz, farofa e couve", 45.0, "Almoço Executivo"],
      [
        "11 - Picanha, arroz, feijão, farofa e fritas",
        55.0,
        "Almoço Executivo",
      ],
      [
        "12 - Carne Assada, arroz, feijão, farofa e maionese",
        35.0,
        "Almoço Executivo",
      ],
      [
        "13 - Omelete (2 ovos, mussarela, presunto, tomate, cebola e orégano)",
        22.0,
        "Almoço Executivo",
      ],
      ["14 - Ovos Fritos (unidade)", 4.0, "Almoço Executivo"],

      // REFEIÇÃO PARA 02 PESSOAS
      [
        "15 - Contra Filé, arroz, feijão, farofa, salada e fritas",
        90.0,
        "Refeição para 02 Pessoas",
      ],
      [
        "16 - Contra Filé à Milanesa, arroz, feijão, farofa, salada e fritas",
        95.0,
        "Refeição para 02 Pessoas",
      ],
      [
        "17 - Filé de Frango, arroz, feijão, farofa, salada de legumes e fritas",
        80.0,
        "Refeição para 02 Pessoas",
      ],
      [
        "18 - Filé de Frango à Milanesa, arroz, feijão, salada e fritas",
        87.0,
        "Refeição para 02 Pessoas",
      ],
      [
        "19 - Linguiça Mineira, arroz, feijão, farofa e couve",
        78.0,
        "Refeição para 02 Pessoas",
      ],
      [
        "20 - Filé de Peixe, arroz, feijão, farofa, salada e fritas",
        95.0,
        "Refeição para 02 Pessoas",
      ],
      [
        "21 - Posta de Peixe, arroz, feijão, farofa, salada e fritas",
        95.0,
        "Refeição para 02 Pessoas",
      ],
      [
        "22 - Omelete, arroz, feijão, farofa, salada e fritas",
        80.0,
        "Refeição para 02 Pessoas",
      ],
      [
        "23 - Feijoada, arroz, farofa e couve",
        95.0,
        "Refeição para 02 Pessoas",
      ],
      [
        "24 - Carne Assada, arroz, feijão, farofa e maionese",
        88.0,
        "Refeição para 02 Pessoas",
      ],

      // BEBIDAS NÃO ALCÓOLICAS
      ["Coca-Cola 2L", 17.0, "Bebidas"],
      ["Coca-Cola 1.5L", 13.0, "Bebidas"],
      ["Coca-Cola 1L", 10.0, "Bebidas"],
      ["Guaraná 2L", 15.0, "Bebidas"],
      ["Guaraná 1L", 9.0, "Bebidas"],
      ["Água com Gás 500ml", 5.0, "Bebidas"],
      ["Água sem Gás 500ml", 4.0, "Bebidas"],
      ["Suco 1L", 10.0, "Bebidas"],
      ["Energético Red Bull", 17.0, "Bebidas"],

      // CERVEJA LONG NECK
      ["Heineken", 13.0, "Cervejas"],
      ["Amstel", 10.0, "Cervejas"],
      ["Budweiser", 12.0, "Cervejas"],
      ["Corona", 13.0, "Cervejas"],
      ["Original", 8.0, "Cervejas"],

      // CERVEJA LATA 600ML
      ["Brahma 600ml", 16.0, "Cervejas"],
      ["Skol 600ml", 16.0, "Cervejas"],
      ["Antarctica 600ml", 16.0, "Cervejas"],
      ["Itaipava 600ml", 16.0, "Cervejas"],

      // ENERGÉTICO
      ["Red Bull Lata", 17.0, "Energético"],

      // PETISCOS
      ["Carne de Sol com Fritas", 148.0, "Petiscos"],
      ["Carne Frita", 143.0, "Petiscos"],
      ["Lombo Frito", 143.0, "Petiscos"],
      ["Cubano de Frango com Fritas", 143.0, "Petiscos"],
      ["Cubano de Peixe com Fritas", 148.0, "Petiscos"],
      ["Tilápia Frita 2 Pessoas", 141.0, "Petiscos"],
      ["Salada Praia 2 Pessoas", 143.0, "Petiscos"],
      ["Picanha 2 Pessoas", 165.0, "Petiscos"],
      ["Prato do Casal Praia 2 Pessoas", 161.0, "Petiscos"],
      ["Filé à Parmegiana 2 Pessoas", 135.0, "Petiscos"],
      ["Contra Filé com Fritas 2 Pessoas", 140.0, "Petiscos"],
      ["Isca de Tilápia", 124.0, "Petiscos"],
      ["Caldeirada", 160.0, "Petiscos"],
      ["Camarão Misto (Camarão, Tilápia, Lula)", 170.0, "Petiscos"],
      ["Tilápia de Forno com Fritas", 160.0, "Petiscos"],
      ["Porção de Queijo", 130.0, "Petiscos"],
      ["Frango à Passarinho com Fritas", 135.0, "Petiscos"],
      ["Torresmo à Passarinho com Fritas", 115.0, "Petiscos"],
      ["Calabresa Acebolada", 134.0, "Petiscos"],
      ["Linguiça Mineira Frita", 130.0, "Petiscos"],
      ["Iscas de Frango com Fritas", 120.0, "Petiscos"],
      ["Porção de Fritas", 55.0, "Petiscos"],
      ["Maniçoba", 90.0, "Petiscos"],
      ["Filé de Aperitivo com Fritas", 121.0, "Petiscos"],
      ["Bife à Cavalo", 122.0, "Petiscos"],
      ["Medalhão de Filé", 155.0, "Petiscos"],
      ["Contra Filé Aperitivo", 120.0, "Petiscos"],

      // REFRIGERANTES (mantive como estava, mas cuidado: tem itens que parecem refeição)
      ["Coca-Cola 1L (Refeição)", 6.0, "Refrigerantes"],
      ["Coca-Cola 1.5L (Refeição)", 7.0, "Refrigerantes"],
      ["Contra Filé com Fritas 2 Pessoas (Refeição)", 140.0, "Refrigerantes"],
      ["Filé de Peixe 2 Pessoas (Refeição)", 120.0, "Refrigerantes"],
      ["Tilápia com Fritas (Refeição)", 160.0, "Refrigerantes"],
      ["Arroz para 2 Pessoas (Refeição)", 16.0, "Refrigerantes"],
      ["Feijão para 2 Pessoas (Refeição)", 12.0, "Refrigerantes"],
      ["Salada para 2 Pessoas (Refeição)", 12.0, "Refrigerantes"],
      ["Pinto da Casa Praia 2 Pessoas (Refeição)", 16.0, "Refrigerantes"],

      // GUARNICÕES
      ["Tilápia Frita 700g", 100.0, "Guarnicões"],
      ["Posta à Milanesa", 160.0, "Guarnicões"],
      ["Original Bohemian Spaten Império Lager", 16.0, "Guarnicões"],
      ["Tilápia Inteira", 100.0, "Guarnicões"],
      ["Tilápia de Peixe", 100.0, "Guarnicões"],
      ["Tilápia de Frango", 100.0, "Guarnicões"],
      ["Tilápia de Camarão", 100.0, "Guarnicões"],

      // PIZZAS 35 CM
      ["377 - Mussarela", 50.0, "Pizzas"],
      ["378 - Quejo com Presunto", 58.0, "Pizzas"],
      ["379 - Calabresa", 60.0, "Pizzas"],
      ["380 - Atum e Bacon", 63.0, "Pizzas"],
      ["381 - Portuguesa", 60.0, "Pizzas"],
      ["382 - Palmito", 65.0, "Pizzas"],
      ["383 - Quatro Queijos", 65.0, "Pizzas"],
      ["384 - Frango com Catupiry", 63.0, "Pizzas"],
      ["385 - Lombro", 65.0, "Pizzas"],
      ["386 - Alho e Bacon", 72.0, "Pizzas"],
      ["387 - Moda da Casa", 55.0, "Pizzas"],

      // PETISCOS (continuação)
      ["110 - Batata Frita Média", 53.0, "Petiscos"],
      ["111 - Batata Frita Grande com Calabresa", 70.0, "Petiscos"],
      ["114 - Polenta com Bacon", 40.0, "Petiscos"],
      ["115 - Polenta Frita com Caldo de Feijão", 40.0, "Petiscos"],
      ["116 - Mandioca Frita", 40.0, "Petiscos"],
      ["117 - Carne de Sol com Aipim", 55.0, "Petiscos"],
      ["118 - Provolone Acebolada", 27.0, "Petiscos"],
      ["119 - Frango à Passarinho com Fritas (pequeno)", 75.0, "Petiscos"],
      ["120 - Iscas de Filé", 55.0, "Petiscos"],
      ["121 - Iscas de Filé com Fritas", 60.0, "Petiscos"],
      ["122 - Filé à Cavalo", 22.0, "Petiscos"],
      ["123 - Frango à Passarinho com Fritas (grande)", 95.0, "Petiscos"],
      ["124 - Isca de Tilápia", 95.0, "Petiscos"],
      ["125 - Picadinho com Fritas", 75.0, "Petiscos"],
      ["126 - Queijo com Goiabada", 22.0, "Petiscos"],
      ["127 - Iscas de Frango com Fritas", 55.0, "Petiscos"],
      ["128 - Tilápia de Frango com Fritas", 35.0, "Petiscos"],
      ["129 - Carne Assada Frita", 22.0, "Petiscos"],
      ["130 - Frango", 20.0, "Petiscos"],

      // PORÇÃO DE PASTEL
      ["Pastel de Carne", 6.0, "Pastéis"],
      ["Pastel de Frango", 6.0, "Pastéis"],
      ["Pastel de Queijo", 6.0, "Pastéis"],
      ["Pastel de Pizza", 6.0, "Pastéis"],
      ["Pastel de Monte Seu Pastel", 20.0, "Pastéis"],
      ["Pastel de Queijo com Presunto", 17.0, "Pastéis"],
      ["Pastel de Queijo Minas e Mussarela", 17.0, "Pastéis"],
      ["Pastel de Frango", 17.0, "Pastéis"],
      ["Pastel de Carne", 20.0, "Pastéis"],
      ["Pastel de Camarão", 25.0, "Pastéis"],

      // SUCO POLPA FRUTA
      ["Suco de Laranja 1L", 10.0, "Sucos"],
      ["Suco Copo 300 ML", 5.0, "Sucos"],
      ["Suco Jarra 1L", 10.0, "Sucos"],

      // DRINKS DECORADOS
      ["Chopp Vinho Garrafa", 15.0, "Drinks"],
      ["Vinho Especial Garrafa", 75.0, "Drinks"],
      ["Vinho Garrafa", 55.0, "Drinks"],
      ["Vinho Taça", 18.0, "Drinks"],

      // VINHOS
      ["Licor 43", 15.0, "Vinhos"],
      ["Martini", 15.0, "Vinhos"],
      ["Conhaque", 12.0, "Vinhos"],
      ["Tequila", 15.0, "Vinhos"],
      ["Rum Bacardi", 13.0, "Vinhos"],
      ["Vodka Smirnoff", 13.0, "Vinhos"],
      ["Cachaça", 8.0, "Vinhos"],

      // DESTILADOS
      ["Caipirinha", 20.0, "Destilados"],
      ["Caipirinha Vodka", 22.0, "Destilados"],
      ["Caipirinha Especial", 35.0, "Destilados"],
      ["Caipirinha Pinga", 19.0, "Destilados"],
      ["Brasiliruim", 35.0, "Destilados"],
      ["Lette da Macaca", 35.0, "Destilados"],
      ["Casablanca", 35.0, "Destilados"],
      ["Pina Colada", 35.0, "Destilados"],
      ["Sex on The Beach", 35.0, "Destilados"],
      ["Creme Rosa", 35.0, "Destilados"],
      ["Leite da Onça", 24.0, "Destilados"],
      ["Lacol Azul", 35.0, "Destilados"],
      ["Caipirinha Rubim", 35.0, "Destilados"],
      ["Caipirinha Mineira", 35.0, "Destilados"],
      ["Caipirinha Vodka Sabores", 33.0, "Destilados"],
      ["Caipirinha Pinga Sabores", 35.0, "Destilados"],
      ["Campirinha", 35.0, "Destilados"],
      ["Campirinha Vodka", 35.0, "Destilados"],

      // HAMBÚRGUERES
      ["247 - Hambúrguer", 18.0, "Hambúrgueres"],
      ["248 - X-Burguer", 20.0, "Hambúrgueres"],
      ["249 - X-Hamburguedão", 20.0, "Hambúrgueres"],
      ["250 - X-Egg", 24.0, "Hambúrgueres"],
      ["251 - X-Bacon", 25.0, "Hambúrgueres"],
      ["252 - X-Egg Bacon", 27.0, "Hambúrgueres"],
      ["253 - X-Tudo", 29.0, "Hambúrgueres"],
      [
        "254 - X-Âncora (pão, hambúrguer, queijo, presunto, ovo, bacon e salada)",
        39.0,
        "Hambúrgueres",
      ],
      ["255 - X-Frango (frango, queijo e salada)", 20.0, "Hambúrgueres"],
      [
        "256 - X-Frango Bacon (frango, queijo, bacon e salada)",
        23.0,
        "Hambúrgueres",
      ],
      [
        "257 - X-Egg Frango (frango, queijo, ovo, bacon e salada)",
        28.0,
        "Hambúrgueres",
      ],
      [
        "258 - X-Egg Bacon de Frango (frango, queijo, ovo, bacon e salada)",
        30.0,
        "Hambúrgueres",
      ],
      [
        "259 - X-Bacon de Frango (frango, queijo, bacon e salada)",
        28.0,
        "Hambúrgueres",
      ],
      [
        "260 - X-Tudo de Frango (frango, queijo, presunto, ovo, bacon e salada)",
        32.0,
        "Hambúrgueres",
      ],
      [
        "261 - X-Tudo de Frango (pão, frango, queijo, presunto, ovo, bacon e salada)",
        33.0,
        "Hambúrgueres",
      ],
      [
        "262 - X-Âncora de Frango (pão, 2 frango, 2 queijo, 2 presunto, 2 ovo, bacon e salada)",
        41.0,
        "Hambúrgueres",
      ],

      // LOMBO
      ["263 - Lombo", 18.0, "Hambúrgueres"],
      ["264 - X-Lombo", 20.0, "Hambúrgueres"],
      ["265 - X-Lombo Bacon", 23.0, "Hambúrgueres"],
      ["266 - X-Egg Lombo", 24.0, "Hambúrgueres"],
      ["267 - X-Egg Bacon de Lombo", 30.0, "Hambúrgueres"],
      ["268 - X-Bacon de Lombo", 30.0, "Hambúrgueres"],
      ["269 - X-Tudo de Lombo", 32.0, "Hambúrgueres"],
      ["270 - X-Âncora de Lombo", 44.0, "Hambúrgueres"],

      // ACRÉSCIMOS
      ["271 - Batata Frita", 12.0, "Acréscimos"],

      // CALDOS
      ["273 - Caldo Feijão", 20.0, "Caldos"],
      ["274 - Caldo Verde (batata e couve)", 23.0, "Caldos"],
      ["275 - Caldo Entulhar (batata e couve)", 23.0, "Caldos"],
      ["276 - Caldo Mocotó (batata e couve)", 25.0, "Caldos"],
    ];

    const insertProduto = db.prepare(
      "INSERT INTO produtos (nome, preco, categoria) VALUES (?, ?, ?)",
    );
    const insertMany = db.transaction((items) => {
      for (const p of items) insertProduto.run(p[0], p[1], p[2]);
    });
    insertMany(produtos);
  }
}

// ROTAS

app.get("/api/garcons", (req, res) => {
  try {
    const rows = db.prepare("SELECT * FROM garcons WHERE ativo = 1").all();
    res.json(rows);
  } catch (err) {
    res.status(500).json({ error: err.message });
  }
});

app.get("/api/mesas", (req, res) => {
  try {
    const rows = db.prepare("SELECT * FROM mesas ORDER BY numero").all();
    res.json(rows);
  } catch (err) {
    res.status(500).json({ error: err.message });
  }
});

app.get("/api/produtos", (req, res) => {
  try {
    const rows = db
      .prepare("SELECT * FROM produtos ORDER BY categoria, nome")
      .all();
    res.json(rows);
  } catch (err) {
    res.status(500).json({ error: err.message });
  }
});

app.post("/api/comandas", (req, res) => {
  const { mesa_numero, garcom_id, itens } = req.body;
  const data_abertura = new Date().toISOString();

  try {
    const createComanda = db.prepare(
      "INSERT INTO comandas (mesa_numero, garcom_id, data_abertura) VALUES (?, ?, ?)",
    );

    const insertItem = db.prepare(
      "INSERT INTO itens_comanda (comanda_id, produto_id, quantidade, preco_unitario, observacao) VALUES (?, ?, ?, ?, ?)",
    );

    const updateTotal = db.prepare(
      "UPDATE comandas SET total = ? WHERE id = ?",
    );

    let total = 0;

    const tx = db.transaction(() => {
      const info = createComanda.run(mesa_numero, garcom_id, data_abertura);
      const comanda_id = info.lastInsertRowid;

      for (const item of itens) {
        insertItem.run(
          comanda_id,
          item.produto_id,
          item.quantidade,
          item.preco_unitario,
          item.observacao || null,
        );
        total += item.quantidade * item.preco_unitario;
      }

      updateTotal.run(total, comanda_id);

      return comanda_id;
    });

    const comanda_id = tx();
    res.json({ id: comanda_id, message: "Comanda criada com sucesso", total });
  } catch (err) {
    res.status(500).json({ error: err.message });
  }
});

app.get("/api/comandas", (req, res) => {
  const query = `
    SELECT 
      c.id, c.mesa_numero, c.data_abertura, c.data_fechamento,
      c.forma_pagamento, c.total, c.status,
      g.nome as garcom_nome
    FROM comandas c
    JOIN garcons g ON c.garcom_id = g.id
    ORDER BY c.data_abertura DESC
  `;

  try {
    const rows = db.prepare(query).all();
    res.json(rows);
  } catch (err) {
    res.status(500).json({ error: err.message });
  }
});

app.get("/api/comandas/:id", (req, res) => {
  const { id } = req.params;

  const queryComanda = `
    SELECT 
      c.id, c.mesa_numero, c.data_abertura, c.data_fechamento,
      c.forma_pagamento, c.total, c.status,
      g.nome as garcom_nome
    FROM comandas c
    JOIN garcons g ON c.garcom_id = g.id
    WHERE c.id = ?
  `;

  try {
    const comanda = db.prepare(queryComanda).get(id);

    if (!comanda) {
      return res.status(404).json({ error: "Comanda não encontrada" });
    }

    const itens = db
      .prepare(
        `SELECT ic.*, p.nome as produto_nome 
       FROM itens_comanda ic
       JOIN produtos p ON ic.produto_id = p.id
       WHERE ic.comanda_id = ?`,
      )
      .all(id);

    comanda.itens = itens;
    res.json(comanda);
  } catch (err) {
    res.status(500).json({ error: err.message });
  }
});

app.get("/api/comandas/mesa/:numero", (req, res) => {
  const { numero } = req.params;

  try {
    const rows = db
      .prepare(
        `SELECT c.id, c.mesa_numero, c.data_abertura, c.total, c.status, g.nome as garcom_nome
       FROM comandas c
       JOIN garcons g ON c.garcom_id = g.id
       WHERE c.mesa_numero = ? AND c.status = 'aberta'
       ORDER BY c.data_abertura DESC`,
      )
      .all(numero);

    res.json(rows);
  } catch (err) {
    res.status(500).json({ error: err.message });
  }
});

app.put("/api/comandas/:id/fechar", (req, res) => {
  const { id } = req.params;
  const { forma_pagamento } = req.body;
  const data_fechamento = new Date().toISOString();

  try {
    db.prepare(
      "UPDATE comandas SET status = 'fechada', data_fechamento = ?, forma_pagamento = ? WHERE id = ?",
    ).run(data_fechamento, forma_pagamento, id);

    res.json({ message: "Comanda fechada com sucesso" });
  } catch (err) {
    res.status(500).json({ error: err.message });
  }
});

app.get("/api/relatorios/vendas-diarias", (req, res) => {
  const { data_inicio, data_fim } = req.query;

  let query = `
    SELECT 
      DATE(c.data_fechamento) as data,
      COUNT(c.id) as total_comandas,
      SUM(c.total) as total_vendas,
      c.forma_pagamento,
      COUNT(CASE WHEN c.forma_pagamento = 'Dinheiro' THEN 1 END) as qtd_dinheiro,
      COUNT(CASE WHEN c.forma_pagamento = 'Cartão Débito' THEN 1 END) as qtd_debito,
      COUNT(CASE WHEN c.forma_pagamento = 'Cartão Crédito' THEN 1 END) as qtd_credito,
      COUNT(CASE WHEN c.forma_pagamento = 'PIX' THEN 1 END) as qtd_pix,
      COUNT(CASE WHEN c.forma_pagamento = 'Vale Refeição' THEN 1 END) as qtd_vale,
      SUM(CASE WHEN c.forma_pagamento = 'Dinheiro' THEN c.total ELSE 0 END) as total_dinheiro,
      SUM(CASE WHEN c.forma_pagamento = 'Cartão Débito' THEN c.total ELSE 0 END) as total_debito,
      SUM(CASE WHEN c.forma_pagamento = 'Cartão Crédito' THEN c.total ELSE 0 END) as total_credito,
      SUM(CASE WHEN c.forma_pagamento = 'PIX' THEN c.total ELSE 0 END) as total_pix,
      SUM(CASE WHEN c.forma_pagamento = 'Vale Refeição' THEN c.total ELSE 0 END) as total_vale
    FROM comandas c
    WHERE c.status = 'fechada'
  `;

  const params = [];
  if (data_inicio && data_fim) {
    query += ` AND DATE(c.data_fechamento) BETWEEN ? AND ?`;
    params.push(data_inicio, data_fim);
  } else if (data_inicio) {
    query += ` AND DATE(c.data_fechamento) = ?`;
    params.push(data_inicio);
  }

  query += ` GROUP BY DATE(c.data_fechamento) ORDER BY DATE(c.data_fechamento) DESC`;

  try {
    const rows = db.prepare(query).all(...params);
    res.json(rows);
  } catch (err) {
    res.status(500).json({ error: err.message });
  }
});

app.get("/api/relatorios/produtos-mais-vendidos", (req, res) => {
  const { data_inicio, data_fim } = req.query;

  let query = `
    SELECT 
      p.id,
      p.nome,
      p.categoria,
      p.preco,
      SUM(ic.quantidade) as quantidade_vendida,
      SUM(ic.quantidade * ic.preco_unitario) as total_vendido
    FROM itens_comanda ic
    JOIN produtos p ON ic.produto_id = p.id
    JOIN comandas c ON ic.comanda_id = c.id
    WHERE c.status = 'fechada'
  `;

  const params = [];
  if (data_inicio && data_fim) {
    query += ` AND DATE(c.data_fechamento) BETWEEN ? AND ?`;
    params.push(data_inicio, data_fim);
  } else if (data_inicio) {
    query += ` AND DATE(c.data_fechamento) = ?`;
    params.push(data_inicio);
  }

  query += `
    GROUP BY p.id, p.nome, p.categoria, p.preco 
    ORDER BY quantidade_vendida DESC 
    LIMIT 20
  `;

  try {
    const rows = db.prepare(query).all(...params);
    res.json(rows);
  } catch (err) {
    res.status(500).json({ error: err.message });
  }
});

app.get("/api/relatorios/resumo-geral", (req, res) => {
  const { data_inicio, data_fim } = req.query;

  let queryComandas = `
    SELECT 
      COUNT(*) as total_comandas,
      SUM(total) as total_vendas,
      AVG(total) as ticket_medio
    FROM comandas 
    WHERE status = 'fechada'
  `;

  const params = [];
  if (data_inicio && data_fim) {
    queryComandas += ` AND DATE(data_fechamento) BETWEEN ? AND ?`;
    params.push(data_inicio, data_fim);
  } else if (data_inicio) {
    queryComandas += ` AND DATE(data_fechamento) = ?`;
    params.push(data_inicio);
  }

  try {
    const resumo = db.prepare(queryComandas).get(...params);
    res.json(resumo);
  } catch (err) {
    res.status(500).json({ error: err.message });
  }
});

app.listen(PORT, () => {
  console.log(`Servidor rodando em http://localhost:${PORT}`);
});
