@echo off
echo ========================================
echo  SUBINDO PROJETO PARA O GITHUB
echo ========================================
echo.

echo [1/7] Verificando Git...
git --version
if %errorlevel% neq 0 (
    echo ERRO: Git nao instalado!
    echo Baixe em: https://git-scm.com/
    pause
    exit
)

echo.
echo [2/7] Inicializando repositorio...
git init

echo.
echo [3/7] Adicionando arquivos...
git add .

echo.
echo [4/7] Criando commit...
git commit -m "Sistema de Comanda - Ancora de Praia Seca - V1.0"

echo.
echo [5/7] Configurando branch main...
git branch -M main

echo.
echo ========================================
echo  CRIE O REPOSITORIO NO GITHUB AGORA!
echo ========================================
echo.
echo 1. Acesse: https://github.com
echo 2. Clique no + e em "New repository"
echo 3. Nome: restaurante-ancora-praia-seca
echo 4. Nao marque "Initialize with README"
echo 5. Clique em "Create repository"
echo.
pause

echo.
echo ========================================
set /p GITHUB_USER="Digite seu usuario do GitHub: "
echo.

echo [6/7] Conectando com GitHub...
git remote add origin https://github.com/%GITHUB_USER%/restaurante-ancora-praia-seca.git

echo.
echo [7/7] Fazendo push...
echo.
echo IMPORTANTE: Use Personal Access Token como senha!
echo Como criar: github.com ^> Settings ^> Developer settings ^> Tokens
echo.
git push -u origin main

echo.
echo ========================================
echo  SUCESSO! Projeto no GitHub!
echo ========================================
echo.
echo Acesse: https://github.com/%GITHUB_USER%/restaurante-ancora-praia-seca
echo.
echo Proximo passo: Leia DEPLOY.md para colocar online!
echo.
pause
