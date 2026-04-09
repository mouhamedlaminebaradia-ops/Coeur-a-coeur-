#!/bin/zsh

# Empêcher le crash si aucun fichier n'est trouvé (Fix Zsh)
setopt +o nomatch

echo "🌍 Démarrage du serveur local Cœur à Cœur..."

# 1. Ajouter les chemins standards (Homebrew, etc.)
export PATH="/usr/local/bin:/opt/homebrew/bin:$PATH"

# 2. Chercher Node via NVM sans faire crasher le script
if [ -d "$HOME/.nvm/versions/node" ]; then
    for dir in $HOME/.nvm/versions/node/v*; do
        if [ -d "$dir/bin" ]; then
            export PATH="$dir/bin:$PATH"
            break
        fi
    done
fi

# 3. Charger le profil Zsh (pour Conda et autres) - Le plus important
[ -f "$HOME/.zshrc" ] && source "$HOME/.zshrc" &> /dev/null

# Debug simple
if ! command -v npm &> /dev/null; then
    echo "❌ Erreur : npm n'est toujours pas trouvé."
    echo "Conseil : Ouvrez votre terminal, tapez 'npm run dev' manuellement."
    echo "Appuyez sur une touche pour quitter..."
    read -k 1
    exit 1
fi

echo "✅ Node.js trouvé : $(node -v)"
echo "🚀 Lancement du serveur..."

# Se placer dans le dossier du script
cd "$(dirname "$0")"

# Installer les dépendances (nécessaire suite au changement de version)
echo "📦 Vérification et installation des librairies..."
npm install || echo "⚠️ Attention : L'installation a rencontré un avertissement, mais on tente le démarrage."

# Lancer le serveur
npm run dev -- --open

echo "Appuyez sur une touche pour fermer..."
read -k 1
