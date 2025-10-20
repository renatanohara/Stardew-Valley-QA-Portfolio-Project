#!/bin/bash

# Script simples para iniciar o projeto
# Roda os dois servidores em background

echo "🌾 Iniciando Stardew Valley Crops Manager..."

# Criar pasta de logs se não existir
mkdir -p logs

# Iniciar backend
echo "🚀 Iniciando Backend na porta 3000..."
cd backend
node server.js > ../logs/backend.log 2>&1 &
BACKEND_PID=$!
cd ..

# Aguardar 2 segundos
sleep 2

# Iniciar frontend
echo "🎨 Iniciando Frontend na porta 8080..."
cd frontend
npx serve -l 8080 > ../logs/frontend.log 2>&1 &
FRONTEND_PID=$!
cd ..

echo ""
echo "✅ Servidores iniciados!"
echo ""
echo "📡 Backend:  http://localhost:3000"
echo "🎨 Frontend: http://localhost:8080"
echo ""
echo "PIDs: Backend=$BACKEND_PID | Frontend=$FRONTEND_PID"
echo ""
echo "Para parar os servidores, execute:"
echo "  ./scripts/stop.sh"
echo ""
echo "Ou manualmente:"
echo "  kill $BACKEND_PID $FRONTEND_PID"
echo ""

# Salvar PIDs em arquivo
echo $BACKEND_PID > .backend.pid
echo $FRONTEND_PID > .frontend.pid

# Mostrar logs em tempo real (opcional)
echo "Pressione Ctrl+C para sair (servidores continuarão rodando)"
echo ""
tail -f logs/backend.log logs/frontend.log
