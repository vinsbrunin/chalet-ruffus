# Chalet Ruffus · carte clients et caisse tablette

Un seul site, trois écrans :

| Adresse | Pour qui | Usage |
|---|---|---|
| `…/chalet-ruffus/` | Clients | La carte, ouverte en scannant le QR code |
| `…/chalet-ruffus/#caisse` | Vendeurs | La caisse sur la tablette du chalet |
| `…/chalet-ruffus/#qr` | Toi | L'affiche avec le QR code, à imprimer |
| `…/chalet-ruffus/facture/` | Clients | Demande de facture (lien en bas de la carte) |

## Demande de facture (`facture/index.html`)

- Le client indique ses coordonnées (société + n° de TVA, ou particulier), la date, le montant payé TVA comprise, et joint la photo de son ticket Bancontact ou de son extrait de compte (jusqu'à 3 fichiers, photos allégées automatiquement).
- **Envoi principal : Forminit** (forminit.com, plan gratuit : 250 demandes/mois, 100 Mo de photos ; compte julien@vinsbrunin.com, formulaire `6na35k28463`). Réponse en 1 seconde ; notification à julien@vinsbrunin.com (expéditeur notifications@forminit-mail.com) avec toutes les infos et un lien vers chaque photo (lien public, nom de fichier aléatoire). Les demandes restent aussi dans l'espace Forminit.
- **Relais : FormSubmit** (alias de julien@, activé le 16/12/2026) si Forminit ne répond pas : mail avec la photo en pièce jointe, copie à comptabilite@. Confirmation par redirection vers `facture/ok.html`.
- **Secours** si les deux échouent (ou pas de réponse de FormSubmit en 30 s) : « Réessayer » et « Envoyer par e-mail » (messagerie du client, demande rédigée, à comptabilite@ + copie julien@ ; le client joint la photo). Une même demande garde sa référence.
- La facture est toujours émise par **Par Faim de Vins SRL**, à 21 %. Le mail donne la base HTVA et la TVA, le n° de TVA au format Odoo (BE0123456789), un lien de vérification BCE et la marche à suivre.
- Réglages : bloc `CONFIG` en haut du script de `facture/index.html` (alias FormSubmit, adresses, délai, dates du marché, taux).

## 1. Mise en ligne sur GitHub Pages (environ 10 minutes)

1. Sur github.com, clique sur **New repository**, nomme-le `chalet-ruffus`, choisis **Public**, puis **Create repository**.
2. Clique sur **uploading an existing file**. Glisse **tout le contenu** de ce dossier (index.html, sw.js, manifest.webmanifest, qrcode.min.js, les 3 icônes et les polices (.woff2)), puis clique sur **Commit changes**.
3. Va dans **Settings → Pages**. Sous Source, choisis **Deploy from a branch**, puis la branche `main`, dossier `/ (root)`, et clique sur **Save**.
4. Une à deux minutes plus tard, le site est en ligne à l'adresse `https://TON-COMPTE.github.io/chalet-ruffus/`.

Le dépôt peut rester public : il ne contient que la carte. Les ventes ne partent jamais sur internet, elles restent dans la tablette.

## 2. QR code

Le QR code pointe vers `https://vinsbrunin.github.io/chalet-ruffus/`. Cette adresse est réglée dans `urlPublique`, en haut de `const CARTE`. Le dépôt doit donc s'appeler exactement `chalet-ruffus`, sur le compte `vinsbrunin`.
Pour imprimer l'affiche, ouvre `…/chalet-ruffus/#qr` et clique sur **Imprimer** : tu obtiens une affiche A6 sur une feuille A4, à découper. Le PDF fourni à part donne le même résultat.

## 3. Tablette de caisse

- Ouvre `…/chalet-ruffus/#caisse` dans Chrome (Android) ou Safari (iPad).
- Choisis ensuite **Ajouter à l'écran d'accueil**. La caisse s'ouvre alors en plein écran et continue de fonctionner sans connexion après le premier chargement.
- **Rapide** regroupe les produits les plus vendus. Les autres onglets suivent les catégories de la carte.
- **Espèces** : touche le billet reçu ou tape le montant, et la caisse affiche ce qu'il faut rendre.
- **Bancontact** s'encaisse en une seule touche.
- **Chèque Saveur** : touche la valeur du chèque (ou tape-la). Il n'y a pas de rendu de monnaie ; s'il ne couvre pas tout, le reste se paie en espèces ou par Bancontact.
- **Caution verre** ajoute 2 €. **Retour verre** retire 2 € ; s'il est seul sur le ticket, la caisse propose de rendre l'argent.
- Après chaque vente, **Annuler** reste affiché quelques secondes. L'**Historique** permet aussi d'annuler une vente plus ancienne.
- **Journée** donne le CA, le CA cash, le CA BC (les colonnes du planning), le montant des chèques Saveur, les espèces attendues (fond de caisse compris) et les quantités vendues par produit.
- Une journée de caisse va de 6h du matin à 6h le lendemain : les ventes après minuit comptent pour la veille.

**Sécurité des données** : tout est enregistré dans le navigateur de la tablette. Chaque soir, fais **Journée → Exporter le jour (CSV)**. N'efface jamais les données du navigateur pendant le marché. Chaque tablette tient sa propre caisse.

## 4. Changer un produit ou un prix

Sur GitHub, ouvre `index.html`, clique sur le crayon et cherche `const CARTE`. Tout est là :

- **Changer un prix** : `prix: 8` ou `prix: {verre: 5, bouteille: 20}`.
- **Cacher un produit** : ajoute `actif: false`. Un produit avec `prix: null` est caché automatiquement.
- **Onglet Rapide de la caisse** : modifie la liste `rapide`.

Valide avec **Commit changes**. La carte et la caisse se mettent à jour ensemble, en une minute environ.

À compléter avant l'ouverture : le prix de la **tartine de saumon** (cachée pour l'instant) et le **cornet de saucisson** (caché).

Polices : Cinzel et Montserrat (licence SIL Open Font). QR code : bibliothèque qrcode-generator de Kazuhiko Arase (licence MIT).
