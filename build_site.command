#!/bin/bash

# Configuration
echo "🚀 Démarrage de la construction de Cœur à Cœur..."

# FORCE : Ajouter les chemins standards où Node.js se cache souvent
export PATH="/usr/local/bin:/opt/homebrew/bin:$HOME/.nvm/versions/node/v*/bin:$PATH"

# Tenter de charger la configuration utilisateur (au cas où)
if [ -f ~/.zshrc ]; then
    source ~/.zshrc > /dev/null 2>&1
elif [ -f ~/.bash_profile ]; then
    source ~/.bash_profile > /dev/null 2>&1
fi

# Se placer dans le dossier du script
cd "$(dirname "$0")"

# Vérifier si npm est accessible
if ! command -v npm &> /dev/null; then
    echo "❌ Erreur : npm n'est pas trouvé."
    echo "Assurez-vous d'avoir Node.js installé."
    read -p "Appuyez sur Entrée pour quitter..."
    exit 1
fi

# Lancer le build
echo "📦 Construction du site (npm run build)..."
npm run build

# Vérifier si le build a réussi
if [ $? -eq 0 ]; then
    echo "✅ SUCCÈS ! Le site est prêt."
    echo "📂 J'ouvre le dossier 'dist' pour vous..."
    open .
    open dist
    
    echo "🌐 J'ouvre Netlify Drop..."
    open https://app.netlify.com/drop
    
    echo "👉 INSTRUCTION : Glissez le dossier 'dist' sur la page Web qui vient de s'ouvrir."
else
    echo "❌ Une erreur s'est produite pendant la construction."
fi

echo ""
read -p "Appuyez sur Entrée pour fermer cette fenêtre..."
