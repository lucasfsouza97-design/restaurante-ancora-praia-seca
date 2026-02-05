# 🚀 Comandos para Subir no GitHub

## 1. Verificar se Git está instalado
```bash
git --version
```

Se não tiver instalado, baixe em: https://git-scm.com/

## 2. Configurar Git (primeira vez)
```bash
git config --global user.name "Seu Nome"
git config --global user.email "seu-email@exemplo.com"
```

## 3. Inicializar repositório local
```bash
git init
```

## 4. Adicionar todos os arquivos
```bash
git add .
```

## 5. Fazer o primeiro commit
```bash
git commit -m "Sistema de Comanda - Âncora de Praia Seca - V1.0"
```

## 6. Criar repositório no GitHub
1. Acesse: https://github.com
2. Clique no "+" no canto superior direito
3. Clique em "New repository"
4. Nome: `restaurante-ancora-praia-seca`
5. Descrição: `Sistema de Comanda para Restaurante - Âncora de Praia Seca`
6. Público ou Privado (sua escolha)
7. **NÃO** marque "Initialize with README"
8. Clique em "Create repository"

## 7. Conectar com o repositório remoto
```bash
git remote add origin https://github.com/SEU_USUARIO/restaurante-ancora-praia-seca.git
```
**Troque SEU_USUARIO pelo seu username do GitHub!**

## 8. Renomear branch para main
```bash
git branch -M main
```

## 9. Fazer push (enviar) para o GitHub
```bash
git push -u origin main
```

## 10. Inserir credenciais
- Username: seu_usuario_github
- Password: use um Personal Access Token (não a senha normal)

### Como criar Personal Access Token:
1. GitHub → Settings (seu perfil)
2. Developer settings (no final da página)
3. Personal access tokens → Tokens (classic)
4. Generate new token
5. Selecione: `repo` (todos os checkboxes)
6. Gere e copie o token (guarde bem!)
7. Use como senha ao fazer push

## ✅ Pronto! Seu código está no GitHub!

Acesse: `https://github.com/SEU_USUARIO/restaurante-ancora-praia-seca`

---

## 🔄 Atualizações Futuras

Quando fizer mudanças no código:

```bash
git add .
git commit -m "Descrição da mudança"
git push
```

---

## 🌐 Próximo Passo: Deploy Online

Agora que está no GitHub, siga o arquivo `DEPLOY.md` para colocar online!
