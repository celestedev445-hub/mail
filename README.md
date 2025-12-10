# Application Mail - Clone de shadcn/ui Mail Example

Cette application est une reproduction exacte de l'exemple [Mail](https://v3.shadcn.com/examples/mail) de shadcn/ui, créée avec Next.js et shadcn/ui.

## 🚀 Fonctionnalités

- ✉️ Interface de gestion d'emails moderne et élégante
- 📱 Design responsive et accessible
- 🎨 Utilise Tailwind CSS pour le styling
- 🔧 Composants UI de shadcn/ui
- 📧 Liste d'emails avec filtres (Tous / Non lus)
- 👤 Sélecteur de comptes
- 📂 Navigation avec différentes catégories (Inbox, Drafts, Sent, etc.)
- 🏷️ Système de labels pour les emails
- 🔍 Barre de recherche

## 🛠️ Technologies utilisées

- **Next.js 14** - Framework React avec App Router
- **TypeScript** - Typage statique
- **Tailwind CSS** - Framework CSS utilitaire
- **shadcn/ui** - Composants UI réutilisables
- **Radix UI** - Primitives UI accessibles
- **Lucide React** - Icônes
- **date-fns** - Formatage des dates

## 📦 Installation

Les dépendances sont déjà installées. Si vous avez besoin de les réinstaller :

\`\`\`bash
npm install
\`\`\`

## 🚀 Démarrage

Le serveur de développement est déjà en cours d'exécution sur [http://localhost:3000](http://localhost:3000)

Pour le redémarrer :

\`\`\`bash
npm run dev
\`\`\`

## 📁 Structure du projet

\`\`\`
src/
├── app/
│   ├── globals.css          # Styles globaux
│   ├── layout.tsx           # Layout principal
│   └── page.tsx             # Page d'accueil
├── components/
│   ├── mail/
│   │   ├── account-switcher.tsx  # Sélecteur de comptes
│   │   ├── mail-display.tsx      # Affichage d'un email
│   │   ├── mail-list.tsx         # Liste des emails
│   │   ├── mail.tsx              # Composant principal
│   │   └── nav.tsx               # Navigation latérale
│   └── ui/                       # Composants UI de shadcn/ui
└── lib/
    ├── data.ts              # Données de mock des emails
    └── utils.ts             # Utilitaires
\`\`\`

## 🎨 Composants UI inclus

- Button
- Input
- Badge
- Separator
- Tabs
- Scroll Area
- Avatar
- Dropdown Menu
- Tooltip

## 📝 Notes

- L'application utilise des données de mock définies dans `src/lib/data.ts`
- Les dates sont formatées en français avec date-fns
- L'interface est entièrement en français

## 🔗 Référence

Basé sur l'exemple officiel de shadcn/ui : [https://v3.shadcn.com/examples/mail](https://v3.shadcn.com/examples/mail)

