Write-Host "========================================" -ForegroundColor Green
Write-Host "    INSTALAÇÃO DO PROJETO CIARTEC" -ForegroundColor Green
Write-Host "========================================" -ForegroundColor Green
Write-Host ""

# Verificar se o Node.js está instalado
Write-Host "Verificando se o Node.js está instalado..." -ForegroundColor Yellow
try {
    $nodeVersion = node --version
    Write-Host "Node.js encontrado! Versão: $nodeVersion" -ForegroundColor Green
} catch {
    Write-Host "ERRO: Node.js não encontrado!" -ForegroundColor Red
    Write-Host ""
    Write-Host "Por favor, instale o Node.js primeiro:" -ForegroundColor Yellow
    Write-Host "1. Acesse: https://nodejs.org/" -ForegroundColor Cyan
    Write-Host "2. Baixe a versão LTS" -ForegroundColor Cyan
    Write-Host "3. Execute o instalador" -ForegroundColor Cyan
    Write-Host "4. Reinicie o terminal" -ForegroundColor Cyan
    Write-Host ""
    Read-Host "Pressione Enter para sair"
    exit 1
}

Write-Host ""

# Instalar dependências do backend
Write-Host "Instalando dependências do backend..." -ForegroundColor Yellow
try {
    npm install
    Write-Host "Dependências do backend instaladas com sucesso!" -ForegroundColor Green
} catch {
    Write-Host "ERRO ao instalar dependências do backend!" -ForegroundColor Red
    Read-Host "Pressione Enter para sair"
    exit 1
}

Write-Host ""

# Instalar dependências do frontend
Write-Host "Instalando dependências do frontend..." -ForegroundColor Yellow
try {
    Set-Location client
    npm install
    Set-Location ..
    Write-Host "Dependências do frontend instaladas com sucesso!" -ForegroundColor Green
} catch {
    Write-Host "ERRO ao instalar dependências do frontend!" -ForegroundColor Red
    Read-Host "Pressione Enter para sair"
    exit 1
}

Write-Host ""
Write-Host "========================================" -ForegroundColor Green
Write-Host "    INSTALAÇÃO CONCLUÍDA COM SUCESSO!" -ForegroundColor Green
Write-Host "========================================" -ForegroundColor Green
Write-Host ""
Write-Host "Para executar o projeto:" -ForegroundColor Cyan
Write-Host "  npm run dev" -ForegroundColor White
Write-Host ""
Write-Host "Para executar apenas o backend:" -ForegroundColor Cyan
Write-Host "  npm run server" -ForegroundColor White
Write-Host ""
Write-Host "Para executar apenas o frontend:" -ForegroundColor Cyan
Write-Host "  npm run client" -ForegroundColor White
Write-Host ""
Read-Host "Pressione Enter para sair"








