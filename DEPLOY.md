# 🚀 Como Colocar o Sistema Online

## Opção 1: Render.com (RECOMENDADO - 100% Gratuito)

### Passo a Passo:

1. **Criar conta no Render:**
   - Acesse: https://render.com
   - Clique em "Get Started" e crie conta (pode usar GitHub)

2. **Fazer upload do projeto no GitHub:**
   ```bash
   git init
   git add .
   git commit -m "Sistema de Comanda - Âncora de Praia Seca"
   git branch -M main
   git remote add origin https://github.com/SEU_USUARIO/restaurante-ancora.git
   git push -u origin main
   ```

3. **No Render.com:**
   - Clique em "New +" → "Web Service"
   - Conecte seu repositório GitHub
   - Configure:
     - **Name**: ancora-praia-seca
     - **Environment**: Node
     - **Build Command**: `npm install`
     - **Start Command**: `npm start`
     - **Plan**: Free
   - Clique em "Create Web Service"

4. **Aguarde o deploy (2-3 minutos)**
   - Render irá gerar uma URL tipo: `https://ancora-praia-seca.onrender.com`

5. **Pronto! O sistema estará online 24/7**

---

## Opção 2: Railway.app (Também Gratuito)

1. **Criar conta:**
   - Acesse: https://railway.app
   - Faça login com GitHub

2. **Deploy:**
   - Clique em "New Project" → "Deploy from GitHub repo"
   - Selecione seu repositório
   - Railway detecta automaticamente que é Node.js
   - Deploy automático!

3. **Configure domínio:**
   - Settings → Generate Domain
   - URL gerada tipo: `https://restaurante-ancora.up.railway.app`

---

## Opção 3: Vercel (Para Frontend + Backend Serverless)

**Nota:** Requer algumas adaptações no código

1. **Criar conta:**
   - https://vercel.com
   - Login com GitHub

2. **Instalar Vercel CLI:**
   ```bash
   npm install -g vercel
   ```

3. **Deploy:**
   ```bash
   vercel
   ```

---

## 🔧 Configurações Necessárias

### 1. Criar arquivo `package.json` com engines:

Já está configurado! O arquivo atual funciona.

### 2. Porta dinâmica (já configurado):

O servidor já usa `process.env.PORT || 3000`

Se não estiver, edite `server.js`:
```javascript
const PORT = process.env.PORT || 3000;
```

### 3. Banco de dados online:

Para produção, considere migrar para PostgreSQL (gratuito):
- Render oferece PostgreSQL gratuito
- Railway também oferece

---

## 📱 Como Acessar no Celular

Depois de fazer deploy, basta compartilhar o link gerado:
- **Render**: `https://ancora-praia-seca.onrender.com`
- **Railway**: `https://restaurante-ancora.up.railway.app`
- **Vercel**: `https://restaurante-ancora.vercel.app`

**Qualquer dispositivo** (celular, tablet, PC) acessa o mesmo link!

---

## 🎯 Recomendação Final

**Use Render.com:**
- ✅ 100% gratuito
- ✅ Muito fácil de configurar
- ✅ Suporta SQLite (ou pode usar PostgreSQL)
- ✅ HTTPS automático
- ✅ Deploy automático ao fazer push no GitHub
- ✅ Sleeps após 15 min sem uso (mas acorda rápido)

---

## 🚨 IMPORTANTE: Antes de Subir para Produção

### 1. Altere a senha padrão:
Edite `public/index.html`, linha 34:
```javascript
const SENHA_ADMIN = 'SUA_SENHA_FORTE_AQUI';
```

### 2. Use variável de ambiente para senha (mais seguro):
No Render, adicione variável:
- Key: `ADMIN_PASSWORD`
- Value: sua_senha_forte

E no código, leia: `process.env.ADMIN_PASSWORD`

---

## 📞 Apresentação ao Cliente

Depois do deploy, compartilhe:

**Link do Sistema:** https://seu-dominio.onrender.com

**Credenciais:**
- Área do Garçom: Sem senha (acesso livre)
- Administração: Senha configurada
- Relatórios: Senha configurada

**Teste no celular e desktop!**

---

## 🆘 Problemas Comuns

### "Application Error" no Render:
- Verifique os logs no dashboard do Render
- Certifique-se que `npm start` funciona localmente

### Banco SQLite não persiste:
- No Render Free, SQLite é volátil
- Migre para PostgreSQL (também gratuito no Render)

### Sistema demora para abrir:
- Normal no plano gratuito (sleeps após 15 min)
- Primeira requisição "acorda" o servidor (10-30 segundos)
- Depois funciona normal

---

## 📚 Recursos Adicionais

- Documentação Render: https://render.com/docs
- Documentação Railway: https://docs.railway.app
- Deploy Node.js: https://nodejs.org/en/docs/guides/nodejs-docker-webapp
