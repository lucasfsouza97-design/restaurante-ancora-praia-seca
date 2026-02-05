# ⚓ Sistema de Comanda - Âncora de Praia Seca

Sistema completo de gerenciamento de comandas com interface responsiva para celular e desktop.

## 🌟 Funcionalidades

### 📱 Área do Garçom (Sem Senha)
- Seleção de garçom (Duda, Lívia, Érica, Diogo, Junior)
- Escolha de mesa (1-25)
- Cardápio completo com 250+ itens
- Carrinho de pedidos com observações
- Envio direto para a cozinha

### 🔒 Área Administrativa (Com Senha)
- Visualização de comandas abertas
- Fechamento de contas
- Formas de pagamento (Dinheiro, Cartão, PIX, Vale)
- Impressão em papel térmico
- Histórico de comandas

### 📊 Relatórios (Com Senha)
- Resumo geral de vendas
- Vendas diárias detalhadas
- Produtos mais vendidos
- Filtros por período
- Análise por forma de pagamento

## 🎨 Identidade Visual

- Cores: Vermelho (#DC2626) e Preto (#1F2937)
- Design moderno com gradientes
- Totalmente responsivo

## 📋 Cardápio

- **Almoço Executivo**: 14 opções
- **Refeição para 2 Pessoas**: 10 opções
- **Hambúrgueres**: 25 opções (carne, frango, lombo)
- **Caldos**: 4 opções
- **Petiscos**: 40+ opções
- **Pizzas**: 11 sabores
- **Bebidas**: Refrigerantes, cervejas, sucos
- **Drinks**: 20+ opções

**Total: 250+ itens**

## 🔐 Segurança

**Senha Padrão:** `1234`

Para alterar, edite `public/index.html` linha 36.

## 🚀 Como Executar Localmente

```bash
# Instalar dependências
npm install

# Iniciar servidor
npm start

# Acessar
http://localhost:3000
```

## 🌐 Deploy Online

### Opção 1: Render.com (Recomendado)
1. Crie conta em https://render.com
2. Conecte o repositório GitHub
3. Configure:
   - Build: `npm install`
   - Start: `npm start`
4. Deploy automático!

### Opção 2: Railway.app
1. Acesse https://railway.app
2. "New Project" → GitHub repo
3. Deploy automático!

**Leia `DEPLOY.md` para instruções completas.**

## 📱 Acesso Mobile

Depois do deploy online, qualquer dispositivo acessa pelo link:
- Desktop, tablet, smartphone
- Funciona offline após primeira carga
- Interface adaptada para touch

## 🛠️ Tecnologias

- **Backend**: Node.js + Express
- **Banco**: SQLite (pode migrar para PostgreSQL)
- **Frontend**: HTML + JavaScript + Tailwind CSS
- **Segurança**: Autenticação com senha

## 📞 Contato

WhatsApp: (22) 99810-5909

---

## 🆘 Suporte

### Subir para GitHub:
- Execute: `push-to-github.bat`
- Ou siga: `GITHUB.md`

### Deploy Online:
- Siga: `DEPLOY.md`

### Problemas:
- Verifique logs no Render/Railway
- Certifique-se que funciona localmente
- Banco SQLite pode não persistir (use PostgreSQL)

---

**Desenvolvido para Âncora de Praia Seca** ⚓

**Versão:** 1.0  
**Data:** Fevereiro 2026
