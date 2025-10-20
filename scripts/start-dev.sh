#!/bin/bash

# Script para parar os servidores

echo "🛑 Parando servidores..."

# Tentar ler PIDs dos arquivos
if [ -f ".backend.pid" ]; then
    BACKEND_PID=$(cat .backend.pid)
    if kill -0 $BACKEND_PID 2>/dev/null; then
        kill $BACKEND_PID
        echo "✅ Backend parado (PID: $BACKEND_PID)"
    fi
    rm .backend.pid
fi

if [ -f ".frontend.pid" ]; then
    FRONTEND_PID=$(cat .frontend.pid)
    if kill -0 $FRONTEND_PID 2>/dev/null; then
        kill $FRONTEND_PID
        echo "✅ Frontend parado (PID: $FRONTEND_PID)"
    fi
    rm .frontend.pid
fi

# Matar processos nas portas (fallback)
if lsof -ti:3000 >/dev/null 2>&1; then
    kill $(lsof -ti:3000) 2>/dev/null
    echo "✅ Processo na porta 3000 parado"
fi

if lsof -ti:8080 >/dev/null 2>&1; then
    kill $(lsof -ti:8080) 2>/dev/null
    echo "✅ Processo na porta 8080 parado"
fi

echo ""
echo "✅ Todos os servidores foram parados!"
