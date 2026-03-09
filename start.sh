#!/bin/bash

# Conexión SSH con redirección de puerto (en segundo plano)
echo "Estableciendo túnel SSH..."
ssh -f -N -L 3307:10.0.1.217:3306 ubuntu@cod1go.com -i /home/victor/cod1go.key
echo "Túnel SSH activo en 10.0.1.217:3307"

# Iniciar backend (en segundo plano)
echo "Iniciando backend Node.js..."
node --watch backend/bin/www &

# Iniciar frontend Vue
echo "Iniciando frontend Vue..."
npm run --prefix ./frontend serve
