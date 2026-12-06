# FloraDesk

FloraDesk est une application web de gestion de pépinière. Elle permet de consulter un inventaire de plantes, de suivre les quantités et la valeur du stock, et d’afficher la météo d’une ville pour obtenir un conseil d’arrosage.

## Projet de formation

Ce projet a été réalisé dans le cadre de la formation à **YouCode**. Il met en pratique la création d’une interface web, la manipulation du DOM avec JavaScript et la consommation d’une API.

## Fonctionnalités

- Afficher les plantes sous forme de cartes.
- Ajouter, modifier et supprimer une plante.
- Valider les informations du formulaire avant l’enregistrement.
- Rechercher une plante par son nom commun ou scientifique.
- Filtrer les plantes par catégorie et trier les résultats par nom, prix ou stock.
- Consulter les indicateurs du tableau de bord : références, unités en stock, valeur de l’inventaire et stock critique.
- Rechercher une ville, consulter sa météo actuelle et afficher un conseil d’arrosage adapté à la température.

## Technologies utilisées

- **HTML** pour la structure des pages.
- **Tailwind CSS 4** pour la mise en forme responsive.
- **JavaScript (modules ES)** pour les interactions, la validation, le rendu des cartes et les calculs.
- **JSON** (`data/plants.json`) comme source initiale des plantes.
- **Open-Meteo** pour la recherche des coordonnées d’une ville et les données météo.

## Organisation du projet

```text
FloraDesk/
├── assets/img/                 Images utilisées dans l’interface
├── css/                        Feuilles de style et CSS généré par Tailwind
├── data/plants.json            Données initiales des plantes
├── js/
│   ├── services/               Chargement des plantes et appels API météo
│   ├── storage/                État des plantes en mémoire
│   ├── ui/                     Affichage des cartes, du tableau de bord et de la météo
│   ├── utils/                  Validation, recherche, filtres, calculs et actions
│   └── main.js                 Point d’entrée de l’application
├── index.html
└── package.json
```

## Lancer le projet

1. Installer les dépendances avec `npm install`.
2. Lancer Tailwind en mode surveillance avec `npm run dev`.
3. Ouvrir `index.html` avec un serveur local, par exemple l’extension **Live Server** de VS Code. Le serveur est nécessaire pour charger `data/plants.json` et les modules JavaScript.

## À savoir

Les plantes sont chargées depuis `data/plants.json` au démarrage. Les ajouts, modifications et suppressions sont conservés dans l’état JavaScript pendant la session, mais ne sont pas enregistrés dans le fichier JSON ni dans le stockage du navigateur. Un rechargement de la page restaure donc les données initiales.
