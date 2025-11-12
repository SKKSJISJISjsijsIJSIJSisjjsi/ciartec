@echo off
echo ========================================
echo    INSTALACAO DO PROJETO CIARTEC
echo ========================================
echo.

echo Verificando se o Node.js esta instalado...
node --version >nul 2>&1
if %errorlevel% neq 0 (
    echo ERRO: Node.js nao encontrado!
    echo.
    echo Por favor, instale o Node.js primeiro:
    echo 1. Acesse: https://nodejs.org/
    echo 2. Baixe a versao LTS
    echo 3. Execute o instalador
    echo 4. Reinicie o terminal
    echo.
    pause
    exit /b 1
)

echo Node.js encontrado!
echo.

echo Instalando dependencias do backend...
call npm install
if %errorlevel% neq 0 (
    echo ERRO ao instalar dependencias do backend!
    pause
    exit /b 1
)

echo.
echo Instalando dependencias do frontend...
cd client
call npm install
if %errorlevel% neq 0 (
    echo ERRO ao instalar dependencias do frontend!
    pause
    exit /b 1
)
cd ..

echo.
echo ========================================
echo    INSTALACAO CONCLUIDA COM SUCESSO!
echo ========================================
echo.
echo Para executar o projeto:
echo   npm run dev
echo.
echo Para executar apenas o backend:
echo   npm run server
echo.
echo Para executar apenas o frontend:
echo   npm run client
echo.
pause

