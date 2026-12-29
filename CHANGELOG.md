# Changelog

Toutes les évolutions notables de `sport-hub-back` sont listées ici.
Format inspiré de [Keep a Changelog](https://keepachangelog.com/fr/1.1.0/) ; versions au sens [SemVer](https://semver.org/lang/fr/).

## [1.0.5]

### Ajouté

- Déploiement : passerelle nginx (`deploy/app/gateway.conf`) qui sert l'application sous `/sporthub/`, publiée sur `127.0.0.1:8080` ; `tailscale serve` la rend accessible sur `http://bonsai/sporthub`.

### Corrigé

- Déploiement : l'URL d'accès documentée en 1.0.2 (`https://bonsai`, racine) est remplacée par `http://bonsai/sporthub`.

## [1.0.4]

### Ajouté

- Déploiement : diagnostic réseau Tailscale (status, netcheck, ping vers bonsai) à chaque run, et diagnostic automatique sur bonsai en cas d'échec.
- Déploiement : export/compression et transfert/chargement de l'image mesurés (taille, durée, débit).

### Modifié

- Déploiement : délai du transfert de l'image porté à 900 s, délai du job à 25 min.

## [1.0.3]

### Corrigé

- Déploiement : chaque appel SSH distant a un `timeout` et les appels sans entrée utilisent `ssh -n`, pour qu’un déploiement ne reste plus bloqué.
- CI : la release GitHub et son tag sont créés aussi pour les merges de release nommés `release: x.y.z`.

## [1.0.2]

### Ajouté

- Déploiement : le front n'est plus publié sur un port de l'hôte ; une passerelle sur bonsai devient l'entrée unique de l'application, avec un chemin par app (`http://bonsai/sporthub`).

### Modifié

- Origine CORS de l'API : `http://bonsai`.

## [1.0.1]

### Corrigé

- Déploiement : délais SSH et timeout de job pour éviter qu'un déploiement reste bloqué.
- Contrat OpenAPI régénéré pour la version 1.0.1.
- Test e2e du modèle d'import de séances : prise en compte de la famille renforcement.

## [1.0.0]

Première mise en production de l'API sur bonsai, derrière Tailscale.

### Ajouté

- Alimentation : base d'aliments (import Ciqual, création, suppression, renommage), recettes avec composants, quantités et tags de repas, synthèse nutritionnelle, calendrier alimentaire, liste de courses d'une période, import JSON d'aliments et de recettes.
- Séances : heure de début obligatoire, glucides et hydratation facultatifs, format `plan-seances` en version 2.
- Tableau de bord : choix de la semaine ou du mois via une date optionnelle ; la musculation Garmin est classée dans la famille renforcement.
- Déploiement : image Docker de l'API, compose Postgres séparé de l'application, déploiement automatique à la mise en production par GitHub Actions.

### Modifié

- Dépendances mises à jour (Dependabot, Vitest 5, actions GitHub).
- `mysql2` forcé en 3.27.0 pour corriger un avis de sécurité de niveau élevé.

## [0.1.0]

Première version de l'API sport-hub.

### Socle

- Socle NestJS, modèle de données et première migration Prisma.
- Erreurs uniformes au format Problem Details (RFC 9457).
- Client HTTP sortant fiable, vérification de santé de la base.
- Contrat OpenAPI versionné, généré sans base et vérifié en CI.
- Base de test e2e via Docker Compose.

### Garmin

- Authentification auprès de l'API Garmin Personal officielle.
- Synchronisation des activités dans la base, planifiée automatiquement.
- Liste paginée des activités, avec FC moyenne, détail et série de FC décodée depuis le fichier FIT d'origine.
- Exposition de l'effort perçu (RPE), du ressenti, des seuils de zones cardiaques, des données de récupération journalières, du nom affiché du compte et des calories journalières.

### Séances et planification

- Séances planifiées composées de modules ordonnés, avec titre, famille de sport (course, vélo, natation) et objectifs de séance.
- Récurrence hebdomadaire, liste des occurrences par période, déplacement, annulation et restauration d'une occurrence.
- Import d'un plan de séances en JSON (ajout uniquement), modèle d'import publié.
- Export d'une semaine, d'un mois ou d'une séance avec son réalisé en JSON.
- Rapprochement des activités Garmin réalisées avec les séances planifiées.
- Créneaux de disponibilité libres et occupés, calcul de la durée restante.
- Pauses qui suspendent la planification, export ICS en lecture seule.
- Référentiel des disciplines alimenté par la synchronisation Garmin, avec famille de sport.

### Objectifs et statistiques

- Objectifs et événements (format, date, temps cible), cible hebdomadaire et réalisé de la semaine.
- Volume d'entraînement par semaine et par mois, indicateurs agrégés du tableau de bord.
- Répartition par type et par famille de sport.

### Conseils (IA)

- Génération d'une séance d'entraînement via Claude.
- Génération du planning d'une période dans les créneaux libres.
- Commentaire généré par activité réalisée, bilan hebdomadaire d'une semaine ISO, conseil du tableau de bord.
- Modification manuelle du commentaire d'une activité.

### Corrections notables

- La FC à zéro est traitée comme l'absence de capteur.
- L'import accepte le titre, la distance et les zones cibles d'une séance.
- Les diagnostics Garmin temporaires ont été retirés.
