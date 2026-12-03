# Chalet Ruffus · carte clients et caisse tablette

Un seul site, trois écrans :

| Adresse | Pour qui | Usage |
|---|---|---|
| `…/chalet-ruffus/` | Clients | La carte, ouverte en scannant le QR code |
| `…/chalet-ruffus/#caisse` | Vendeurs | La caisse sur la tablette du chalet |
| `…/chalet-ruffus/#qr` | Toi | L'affiche avec le QR code, à imprimer |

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
- **Tickets** : indique le nombre de tickets boissons (3 € pièce, sans rendu de monnaie). S'ils ne couvrent pas tout, le reste se paie en espèces ou par Bancontact.
- **Caution verre** ajoute 2 €. **Retour verre** retire 2 € ; s'il est seul sur le ticket, la caisse propose de rendre l'argent.
- Après chaque vente, **Annuler** reste affiché quelques secondes. L'**Historique** permet aussi d'annuler une vente plus ancienne.
- **Journée** donne le CA, le CA cash et le CA BC (les colonnes du planning), le nombre de tickets à se faire rembourser, les espèces attendues (fond de caisse compris) et les quantités vendues par produit.
- Une journée de caisse va de 6h du matin à 6h le lendemain : les ventes après minuit comptent pour la veille.

**Sécurité des données** : tout est enregistré dans le navigateur de la tablette. Chaque soir, fais **Journée → Exporter le jour (CSV)**. N'efface jamais les données du navigateur pendant le marché. Chaque tablette tient sa propre caisse.

## 4. Changer un produit ou un prix

Sur GitHub, ouvre `index.html`, clique sur le crayon et cherche `const CARTE`. Tout est là :

- **Changer un prix** : `prix: 8` ou `prix: {verre: 5, bouteille: 20}`.
- **Cacher un produit** : ajoute `actif: false`. Un produit avec `prix: null` est caché automatiquement.
- **Onglet Rapide de la caisse** : modifie la liste `rapide`.

Valide avec **Commit changes**. La carte et la caisse se mettent à jour ensemble, en une minute environ.

À compléter avant l'ouverture :
- le prix de la **tartine de saumon** ;
- le prix du **Kombucha Mani** ;
- le **cornet de saucisson**, actuellement caché.

Polices : Cinzel et Montserrat (licence SIL Open Font). QR code : bibliothèque qrcode-generator de Kazuhiko Arase (licence MIT).
