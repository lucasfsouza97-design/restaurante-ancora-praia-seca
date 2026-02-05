const express = require('express');
const cors = require('cors');
const bodyParser = require('body-parser');
const sqlite3 = require('sqlite3').verbose();
const path = require('path');

const app = express();
const PORT = process.env.PORT || 3000;

app.use(cors());
app.use(bodyParser.json());
app.use(express.static('public'));

const db = new sqlite3.Database('./restaurante.db', (err) => {
  if (err) {
    console.error('Erro ao conectar ao banco de dados:', err);
  } else {
    console.log('Conectado ao banco de dados SQLite');
    initDatabase();
  }
});

function initDatabase() {
  db.serialize(() => {
    db.run(`CREATE TABLE IF NOT EXISTS garcons (
      id INTEGER PRIMARY KEY AUTOINCREMENT,
      nome TEXT NOT NULL,
      ativo INTEGER DEFAULT 1
    )`);

    db.run(`CREATE TABLE IF NOT EXISTS mesas (
      id INTEGER PRIMARY KEY AUTOINCREMENT,
      numero INTEGER UNIQUE NOT NULL,
      status TEXT DEFAULT 'livre'
    )`);

    db.run(`CREATE TABLE IF NOT EXISTS produtos (
      id INTEGER PRIMARY KEY AUTOINCREMENT,
      nome TEXT NOT NULL,
      preco REAL NOT NULL,
      categoria TEXT
    )`);

    db.run(`CREATE TABLE IF NOT EXISTS comandas (
      id INTEGER PRIMARY KEY AUTOINCREMENT,
      mesa_numero INTEGER NOT NULL,
      garcom_id INTEGER NOT NULL,
      data_abertura TEXT NOT NULL,
      data_fechamento TEXT,
      forma_pagamento TEXT,
      total REAL DEFAULT 0,
      status TEXT DEFAULT 'aberta',
      FOREIGN KEY (garcom_id) REFERENCES garcons(id)
    )`);

    db.run(`CREATE TABLE IF NOT EXISTS itens_comanda (
      id INTEGER PRIMARY KEY AUTOINCREMENT,
      comanda_id INTEGER NOT NULL,
      produto_id INTEGER NOT NULL,
      quantidade INTEGER NOT NULL,
      preco_unitario REAL NOT NULL,
      observacao TEXT,
      FOREIGN KEY (comanda_id) REFERENCES comandas(id),
      FOREIGN KEY (produto_id) REFERENCES produtos(id)
    )`);

    db.get("SELECT COUNT(*) as count FROM garcons", (err, row) => {
      if (row.count === 0) {
        db.run("INSERT INTO garcons (nome) VALUES (?)", ['Duda']);
        db.run("INSERT INTO garcons (nome) VALUES (?)", ['Lívia']);
        db.run("INSERT INTO garcons (nome) VALUES (?)", ['Érica']);
        db.run("INSERT INTO garcons (nome) VALUES (?)", ['Diogo']);
        db.run("INSERT INTO garcons (nome) VALUES (?)", ['Junior']);
      }
    });

    db.get("SELECT COUNT(*) as count FROM mesas", (err, row) => {
      if (row.count === 0) {
        for (let i = 1; i <= 25; i++) {
          db.run("INSERT INTO mesas (numero) VALUES (?)", [i]);
        }
      }
    });

    db.get("SELECT COUNT(*) as count FROM produtos", (err, row) => {
      if (row.count === 0) {
        const produtos = [
          // ALMOÇO EXECUTIVO
          ['01 - Contra Filé, arroz, feijão, farofa, salada e fritas', 35.00, 'Almoço Executivo'],
          ['02 - Contra Filé à Milanesa, arroz, feijão, farofa, salada e fritas', 38.00, 'Almoço Executivo'],
          ['03 - Filé de Frango, arroz, feijão, farofa, salada de legumes e fritas', 32.00, 'Almoço Executivo'],
          ['04 - Filé de Frango à Milanesa, arroz, feijão, salada e fritas', 35.00, 'Almoço Executivo'],
          ['05 - Linguiça Mineira, arroz, feijão, farofa e couve', 32.00, 'Almoço Executivo'],
          ['06 - Filé de Peixe, arroz, feijão, farofa, salada e fritas', 37.00, 'Almoço Executivo'],
          ['07 - Posta de Peixe, arroz, feijão, farofa, salada e fritas', 37.00, 'Almoço Executivo'],
          ['08 - Omelete, arroz, feijão, farofa, salada e fritas', 32.00, 'Almoço Executivo'],
          ['09 - Carré, arroz, feijão, farofa e couve', 32.00, 'Almoço Executivo'],
          ['10 - Feijoada, arroz, farofa e couve', 45.00, 'Almoço Executivo'],
          ['11 - Picanha, arroz, feijão, farofa e fritas', 55.00, 'Almoço Executivo'],
          ['12 - Carne Assada, arroz, feijão, farofa e maionese', 35.00, 'Almoço Executivo'],
          ['13 - Omelete (2 ovos, mussarela, presunto, tomate, cebola e orégano)', 22.00, 'Almoço Executivo'],
          ['14 - Ovos Fritos (unidade)', 4.00, 'Almoço Executivo'],
          
          // REFEIÇÃO PARA 02 PESSOAS
          ['15 - Contra Filé, arroz, feijão, farofa, salada e fritas', 90.00, 'Refeição para 02 Pessoas'],
          ['16 - Contra Filé à Milanesa, arroz, feijão, farofa, salada e fritas', 95.00, 'Refeição para 02 Pessoas'],
          ['17 - Filé de Frango, arroz, feijão, farofa, salada de legumes e fritas', 80.00, 'Refeição para 02 Pessoas'],
          ['18 - Filé de Frango à Milanesa, arroz, feijão, salada e fritas', 87.00, 'Refeição para 02 Pessoas'],
          ['19 - Linguiça Mineira, arroz, feijão, farofa e couve', 78.00, 'Refeição para 02 Pessoas'],
          ['20 - Filé de Peixe, arroz, feijão, farofa, salada e fritas', 95.00, 'Refeição para 02 Pessoas'],
          ['21 - Posta de Peixe, arroz, feijão, farofa, salada e fritas', 95.00, 'Refeição para 02 Pessoas'],
          ['22 - Omelete, arroz, feijão, farofa, salada e fritas', 80.00, 'Refeição para 02 Pessoas'],
          ['23 - Feijoada, arroz, farofa e couve', 95.00, 'Refeição para 02 Pessoas'],
          ['24 - Carne Assada, arroz, feijão, farofa e maionese', 88.00, 'Refeição para 02 Pessoas'],
          
          // BEBIDAS NÃO ALCÓOLICAS
          ['Coca-Cola 2L', 17.00, 'Bebidas'],
          ['Coca-Cola 1.5L', 13.00, 'Bebidas'],
          ['Coca-Cola 1L', 10.00, 'Bebidas'],
          ['Guaraná 2L', 15.00, 'Bebidas'],
          ['Guaraná 1L', 9.00, 'Bebidas'],
          ['Água com Gás 500ml', 5.00, 'Bebidas'],
          ['Água sem Gás 500ml', 4.00, 'Bebidas'],
          ['Suco 1L', 10.00, 'Bebidas'],
          ['Energético Red Bull', 17.00, 'Bebidas'],
          
          // CERVEJA LONG NECK
          ['Heineken', 13.00, 'Cervejas'],
          ['Amstel', 10.00, 'Cervejas'],
          ['Budweiser', 12.00, 'Cervejas'],
          ['Corona', 13.00, 'Cervejas'],
          ['Original', 8.00, 'Cervejas'],
          
          // CERVEJA LATA 600ML
          ['Brahma 600ml', 16.00, 'Cervejas'],
          ['Skol 600ml', 16.00, 'Cervejas'],
          ['Antarctica 600ml', 16.00, 'Cervejas'],
          ['Itaipava 600ml', 16.00, 'Cervejas'],
          
          // ENERGÉTICO
          ['Red Bull Lata', 17.00, 'Energético'],
          
          // PETISCOS
          ['Carne de Sol com Fritas', 148.00, 'Petiscos'],
          ['Carne Frita', 143.00, 'Petiscos'],
          ['Lombo Frito', 143.00, 'Petiscos'],
          ['Cubano de Frango com Fritas', 143.00, 'Petiscos'],
          ['Cubano de Peixe com Fritas', 148.00, 'Petiscos'],
          ['Tilápia Frita 2 Pessoas', 141.00, 'Petiscos'],
          ['Salada Praia 2 Pessoas', 143.00, 'Petiscos'],
          ['Picanha 2 Pessoas', 165.00, 'Petiscos'],
          ['Prato do Casal Praia 2 Pessoas', 161.00, 'Petiscos'],
          ['Filé à Parmegiana 2 Pessoas', 135.00, 'Petiscos'],
          ['Contra Filé com Fritas 2 Pessoas', 140.00, 'Petiscos'],
          ['Isca de Tilápia', 124.00, 'Petiscos'],
          ['Caldeirada', 160.00, 'Petiscos'],
          ['Camarão Misto (Camarão, Tilápia, Lula)', 170.00, 'Petiscos'],
          ['Tilápia de Forno com Fritas', 160.00, 'Petiscos'],
          ['Porção de Queijo', 130.00, 'Petiscos'],
          ['Frango à Passarinho com Fritas', 135.00, 'Petiscos'],
          ['Torresmo à Passarinho com Fritas', 115.00, 'Petiscos'],
          ['Calabresa Acebolada', 134.00, 'Petiscos'],
          ['Linguiça Mineira Frita', 130.00, 'Petiscos'],
          ['Iscas de Frango com Fritas', 120.00, 'Petiscos'],
          ['Porção de Fritas', 55.00, 'Petiscos'],
          ['Maniçoba', 90.00, 'Petiscos'],
          ['Filé de Aperitivo com Fritas', 121.00, 'Petiscos'],
          ['Bife à Cavalo', 122.00, 'Petiscos'],
          ['Medalhão de Filé', 155.00, 'Petiscos'],
          ['Contra Filé Aperitivo', 120.00, 'Petiscos'],
          
          // REFRIGERANTES
          ['Coca-Cola 1L (Refeição)', 6.00, 'Refrigerantes'],
          ['Coca-Cola 1.5L (Refeição)', 7.00, 'Refrigerantes'],
          ['Contra Filé com Fritas 2 Pessoas (Refeição)', 140.00, 'Refrigerantes'],
          ['Filé de Peixe 2 Pessoas (Refeição)', 120.00, 'Refrigerantes'],
          ['Tilápia com Fritas (Refeição)', 160.00, 'Refrigerantes'],
          ['Arroz para 2 Pessoas (Refeição)', 16.00, 'Refrigerantes'],
          ['Feijão para 2 Pessoas (Refeição)', 12.00, 'Refrigerantes'],
          ['Salada para 2 Pessoas (Refeição)', 12.00, 'Refrigerantes'],
          ['Pinto da Casa Praia 2 Pessoas (Refeição)', 16.00, 'Refrigerantes'],
          
          // GUARNICÕES
          ['Tilápia Frita 700g', 100.00, 'Guarnicões'],
          ['Posta à Milanesa', 160.00, 'Guarnicões'],
          ['Original Bohemian Spaten Império Lager', 16.00, 'Guarnicões'],
          ['Tilápia Inteira', 100.00, 'Guarnicões'],
          ['Tilápia de Peixe', 100.00, 'Guarnicões'],
          ['Tilápia de Frango', 100.00, 'Guarnicões'],
          ['Tilápia de Camarão', 100.00, 'Guarnicões'],
          
          // PIZZAS 35 CM
          ['377 - Mussarela', 50.00, 'Pizzas'],
          ['378 - Quejo com Presunto', 58.00, 'Pizzas'],
          ['379 - Calabresa', 60.00, 'Pizzas'],
          ['380 - Atum e Bacon', 63.00, 'Pizzas'],
          ['381 - Portuguesa', 60.00, 'Pizzas'],
          ['382 - Palmito', 65.00, 'Pizzas'],
          ['383 - Quatro Queijos', 65.00, 'Pizzas'],
          ['384 - Frango com Catupiry', 63.00, 'Pizzas'],
          ['385 - Lombro', 65.00, 'Pizzas'],
          ['386 - Alho e Bacon', 72.00, 'Pizzas'],
          ['387 - Moda da Casa', 55.00, 'Pizzas'],
          
          // PETISCOS (continuação)
          ['110 - Batata Frita Média', 53.00, 'Petiscos'],
          ['111 - Batata Frita Grande com Calabresa', 70.00, 'Petiscos'],
          ['114 - Polenta com Bacon', 40.00, 'Petiscos'],
          ['115 - Polenta Frita com Caldo de Feijão', 40.00, 'Petiscos'],
          ['116 - Mandioca Frita', 40.00, 'Petiscos'],
          ['117 - Carne de Sol com Aipim', 55.00, 'Petiscos'],
          ['118 - Provolone Acebolada', 27.00, 'Petiscos'],
          ['119 - Frango à Passarinho com Fritas (pequeno)', 75.00, 'Petiscos'],
          ['120 - Iscas de Filé', 55.00, 'Petiscos'],
          ['121 - Iscas de Filé com Fritas', 60.00, 'Petiscos'],
          ['122 - Filé à Cavalo', 22.00, 'Petiscos'],
          ['123 - Frango à Passarinho com Fritas (grande)', 95.00, 'Petiscos'],
          ['124 - Isca de Tilápia', 95.00, 'Petiscos'],
          ['125 - Picadinho com Fritas', 75.00, 'Petiscos'],
          ['126 - Queijo com Goiabada', 22.00, 'Petiscos'],
          ['127 - Iscas de Frango com Fritas', 55.00, 'Petiscos'],
          ['128 - Tilápia de Frango com Fritas', 35.00, 'Petiscos'],
          ['129 - Carne Assada Frita', 22.00, 'Petiscos'],
          ['130 - Frango', 20.00, 'Petiscos'],
          
          // PORÇÃO DE PASTEL
          ['Pastel de Carne', 6.00, 'Pastéis'],
          ['Pastel de Frango', 6.00, 'Pastéis'],
          ['Pastel de Queijo', 6.00, 'Pastéis'],
          ['Pastel de Pizza', 6.00, 'Pastéis'],
          ['Pastel de Monte Seu Pastel', 20.00, 'Pastéis'],
          ['Pastel de Queijo com Presunto', 17.00, 'Pastéis'],
          ['Pastel de Queijo Minas e Mussarela', 17.00, 'Pastéis'],
          ['Pastel de Frango', 17.00, 'Pastéis'],
          ['Pastel de Carne', 20.00, 'Pastéis'],
          ['Pastel de Camarão', 25.00, 'Pastéis'],
          
          // SUCO POLPA FRUTA
          ['Suco de Laranja 1L', 10.00, 'Sucos'],
          ['Suco Copo 300 ML', 5.00, 'Sucos'],
          ['Suco Jarra 1L', 10.00, 'Sucos'],
          
          // DRINKS DECORADOS
          ['Chopp Vinho Garrafa', 15.00, 'Drinks'],
          ['Vinho Especial Garrafa', 75.00, 'Drinks'],
          ['Vinho Garrafa', 55.00, 'Drinks'],
          ['Vinho Taça', 18.00, 'Drinks'],
          
          // VINHOS
          ['Licor 43', 15.00, 'Vinhos'],
          ['Martini', 15.00, 'Vinhos'],
          ['Conhaque', 12.00, 'Vinhos'],
          ['Tequila', 15.00, 'Vinhos'],
          ['Rum Bacardi', 13.00, 'Vinhos'],
          ['Vodka Smirnoff', 13.00, 'Vinhos'],
          ['Cachaça', 8.00, 'Vinhos'],
          
          // DESTILADOS
          ['Caipirinha', 20.00, 'Destilados'],
          ['Caipirinha Vodka', 22.00, 'Destilados'],
          ['Caipirinha Especial', 35.00, 'Destilados'],
          ['Caipirinha Pinga', 19.00, 'Destilados'],
          ['Brasiliruim', 35.00, 'Destilados'],
          ['Lette da Macaca', 35.00, 'Destilados'],
          ['Casablanca', 35.00, 'Destilados'],
          ['Pina Colada', 35.00, 'Destilados'],
          ['Sex on The Beach', 35.00, 'Destilados'],
          ['Creme Rosa', 35.00, 'Destilados'],
          ['Leite da Onça', 24.00, 'Destilados'],
          ['Lacol Azul', 35.00, 'Destilados'],
          ['Caipirinha Rubim', 35.00, 'Destilados'],
          ['Caipirinha Mineira', 35.00, 'Destilados'],
          ['Caipirinha Vodka Sabores', 33.00, 'Destilados'],
          ['Caipirinha Pinga Sabores', 35.00, 'Destilados'],
          ['Campirinha', 35.00, 'Destilados'],
          ['Campirinha Vodka', 35.00, 'Destilados'],
          
          // HAMBÚRGUER (PÃO, HAMBÚRGUER, QUEIJO, PRESUNTO, SALADA, TOMATE, MILHO, ERVILHA, BATATA FRITA E MOLHOS)
          ['247 - Hambúrguer', 18.00, 'Hambúrgueres'],
          ['248 - X-Burguer', 20.00, 'Hambúrgueres'],
          ['249 - X-Hamburguedão', 20.00, 'Hambúrgueres'],
          ['250 - X-Egg', 24.00, 'Hambúrgueres'],
          ['251 - X-Bacon', 25.00, 'Hambúrgueres'],
          ['252 - X-Egg Bacon', 27.00, 'Hambúrgueres'],
          ['253 - X-Tudo', 29.00, 'Hambúrgueres'],
          ['254 - X-Âncora (pão, hambúrguer, queijo, presunto, ovo, bacon e salada)', 39.00, 'Hambúrgueres'],
          ['255 - X-Frango (frango, queijo e salada)', 20.00, 'Hambúrgueres'],
          ['256 - X-Frango Bacon (frango, queijo, bacon e salada)', 23.00, 'Hambúrgueres'],
          ['257 - X-Egg Frango (frango, queijo, ovo, bacon e salada)', 28.00, 'Hambúrgueres'],
          ['258 - X-Egg Bacon de Frango (frango, queijo, ovo, bacon e salada)', 30.00, 'Hambúrgueres'],
          ['259 - X-Bacon de Frango (frango, queijo, bacon e salada)', 28.00, 'Hambúrgueres'],
          ['260 - X-Tudo de Frango (frango, queijo, presunto, ovo, bacon e salada)', 32.00, 'Hambúrgueres'],
          ['261 - X-Tudo de Frango (pão, frango, queijo, presunto, ovo, bacon e salada)', 33.00, 'Hambúrgueres'],
          ['262 - X-Âncora de Frango (pão, 2 frango, 2 queijo, 2 presunto, 2 ovo, bacon e salada)', 41.00, 'Hambúrgueres'],
          
          // LOMBO
          ['263 - Lombo', 18.00, 'Hambúrgueres'],
          ['264 - X-Lombo', 20.00, 'Hambúrgueres'],
          ['265 - X-Lombo Bacon', 23.00, 'Hambúrgueres'],
          ['266 - X-Egg Lombo', 24.00, 'Hambúrgueres'],
          ['267 - X-Egg Bacon de Lombo', 30.00, 'Hambúrgueres'],
          ['268 - X-Bacon de Lombo', 30.00, 'Hambúrgueres'],
          ['269 - X-Tudo de Lombo', 32.00, 'Hambúrgueres'],
          ['270 - X-Âncora de Lombo', 44.00, 'Hambúrgueres'],
          
          // ACRESCENTAR NO LANCHE
          ['271 - Batata Frita', 12.00, 'Acréscimos'],
          
          // CALDOS 500 ML
          ['273 - Caldo Feijão', 20.00, 'Caldos'],
          ['274 - Caldo Verde (batata e couve)', 23.00, 'Caldos'],
          ['275 - Caldo Entulhar (batata e couve)', 23.00, 'Caldos'],
          ['276 - Caldo Mocotó (batata e couve)', 25.00, 'Caldos']
        ];
        produtos.forEach(p => {
          db.run("INSERT INTO produtos (nome, preco, categoria) VALUES (?, ?, ?)", p);
        });
      }
    });
  });
}

app.get('/api/garcons', (req, res) => {
  db.all("SELECT * FROM garcons WHERE ativo = 1", (err, rows) => {
    if (err) {
      res.status(500).json({ error: err.message });
    } else {
      res.json(rows);
    }
  });
});

app.get('/api/mesas', (req, res) => {
  db.all("SELECT * FROM mesas ORDER BY numero", (err, rows) => {
    if (err) {
      res.status(500).json({ error: err.message });
    } else {
      res.json(rows);
    }
  });
});

app.get('/api/produtos', (req, res) => {
  db.all("SELECT * FROM produtos ORDER BY categoria, nome", (err, rows) => {
    if (err) {
      res.status(500).json({ error: err.message });
    } else {
      res.json(rows);
    }
  });
});

app.post('/api/comandas', (req, res) => {
  const { mesa_numero, garcom_id, itens } = req.body;
  const data_abertura = new Date().toISOString();

  db.run(
    "INSERT INTO comandas (mesa_numero, garcom_id, data_abertura) VALUES (?, ?, ?)",
    [mesa_numero, garcom_id, data_abertura],
    function(err) {
      if (err) {
        res.status(500).json({ error: err.message });
      } else {
        const comanda_id = this.lastID;
        let total = 0;

        const insertPromises = itens.map(item => {
          return new Promise((resolve, reject) => {
            db.run(
              "INSERT INTO itens_comanda (comanda_id, produto_id, quantidade, preco_unitario, observacao) VALUES (?, ?, ?, ?, ?)",
              [comanda_id, item.produto_id, item.quantidade, item.preco_unitario, item.observacao || null],
              (err) => {
                if (err) reject(err);
                else {
                  total += item.quantidade * item.preco_unitario;
                  resolve();
                }
              }
            );
          });
        });

        Promise.all(insertPromises)
          .then(() => {
            db.run("UPDATE comandas SET total = ? WHERE id = ?", [total, comanda_id]);
            res.json({ id: comanda_id, message: 'Comanda criada com sucesso', total });
          })
          .catch(err => {
            res.status(500).json({ error: err.message });
          });
      }
    }
  );
});

app.get('/api/comandas', (req, res) => {
  const query = `
    SELECT 
      c.id, c.mesa_numero, c.data_abertura, c.data_fechamento,
      c.forma_pagamento, c.total, c.status,
      g.nome as garcom_nome
    FROM comandas c
    JOIN garcons g ON c.garcom_id = g.id
    ORDER BY c.data_abertura DESC
  `;
  
  db.all(query, (err, rows) => {
    if (err) {
      res.status(500).json({ error: err.message });
    } else {
      res.json(rows);
    }
  });
});

app.get('/api/comandas/:id', (req, res) => {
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
  
  db.get(queryComanda, [id], (err, comanda) => {
    if (err) {
      res.status(500).json({ error: err.message });
    } else if (!comanda) {
      res.status(404).json({ error: 'Comanda não encontrada' });
    } else {
      db.all(
        `SELECT ic.*, p.nome as produto_nome 
         FROM itens_comanda ic
         JOIN produtos p ON ic.produto_id = p.id
         WHERE ic.comanda_id = ?`,
        [id],
        (err, itens) => {
          if (err) {
            res.status(500).json({ error: err.message });
          } else {
            comanda.itens = itens;
            res.json(comanda);
          }
        }
      );
    }
  });
});

app.get('/api/comandas/mesa/:numero', (req, res) => {
  const { numero } = req.params;
  
  db.all(
    `SELECT c.id, c.mesa_numero, c.data_abertura, c.total, c.status, g.nome as garcom_nome
     FROM comandas c
     JOIN garcons g ON c.garcom_id = g.id
     WHERE c.mesa_numero = ? AND c.status = 'aberta'
     ORDER BY c.data_abertura DESC`,
    [numero],
    (err, rows) => {
      if (err) {
        res.status(500).json({ error: err.message });
      } else {
        res.json(rows);
      }
    }
  );
});

app.put('/api/comandas/:id/fechar', (req, res) => {
  const { id } = req.params;
  const { forma_pagamento } = req.body;
  const data_fechamento = new Date().toISOString();

  db.run(
    "UPDATE comandas SET status = 'fechada', data_fechamento = ?, forma_pagamento = ? WHERE id = ?",
    [data_fechamento, forma_pagamento, id],
    function(err) {
      if (err) {
        res.status(500).json({ error: err.message });
      } else {
        res.json({ message: 'Comanda fechada com sucesso' });
      }
    }
  );
});

app.get('/api/relatorios/vendas-diarias', (req, res) => {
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
  
  db.all(query, params, (err, rows) => {
    if (err) {
      res.status(500).json({ error: err.message });
    } else {
      res.json(rows);
    }
  });
});

app.get('/api/relatorios/produtos-mais-vendidos', (req, res) => {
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
  
  query += ` GROUP BY p.id, p.nome, p.categoria, p.preco 
            ORDER BY quantidade_vendida DESC 
            LIMIT 20`;
  
  db.all(query, params, (err, rows) => {
    if (err) {
      res.status(500).json({ error: err.message });
    } else {
      res.json(rows);
    }
  });
});

app.get('/api/relatorios/resumo-geral', (req, res) => {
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
  
  db.get(queryComandas, params, (err, resumo) => {
    if (err) {
      res.status(500).json({ error: err.message });
    } else {
      res.json(resumo);
    }
  });
});

app.listen(PORT, () => {
  console.log(`Servidor rodando em http://localhost:${PORT}`);
});
