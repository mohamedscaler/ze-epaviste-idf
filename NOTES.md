# Ze Épaviste IDF — journal du projet

## Contexte
- Landing page d'un 2e nom commercial (épaviste, enlèvement gratuit + rachat, Île-de-France), demandée par Miro le 28/12/2026.
- Doit être différente de lepaviste-idf.fr : autres photos, autre disposition, autre numéro.
- Direction visuelle : noir + jaune sécurité (#ffc400), typo Archivo (titres) + Inter (texte), angles quasi droits.

## Fichiers
- index.html : la landing. style.css : styles (nommage Client-First). script.js : défilant, apparitions, formulaire, suivi des clics.
- mentions-legales.html : modèle, infos entreprise à compléter.

## À compléter avant de lancer des pubs
- Numéro FICTIF partout : « 01 00 00 00 00 » / « tel:+33100000000 » ; WhatsApp fictif « 33600000000 » (index.html + script.js).
- Adresse e-mail du formulaire : variable EMAIL dans script.js (vide = le formulaire invite à appeler).
- Raison sociale : FAIT (AUTO AND CO). E-mail de contact des mentions légales : à compléter.
- Balise Google Ads / Meta Pixel : emplacements commentés dans le <head>.
- Promesses à valider avec l'entreprise : gratuit, 7j/7, rachat, interventions en sous-sol.

## Photos (Unsplash, licence gratuite, chargées depuis images.unsplash.com)
- Hero : photo-1730514785075-b065c757b653 (dépanneuse avec voiture sur plateau)
- Cartes : 1562225517-1176a7751893 (voiture sale en parking), 1686966933735-305bd8fe0a77 (voiture chargée sur plateau), 1759343824651-123efde3531e (voiture abandonnée), 1660029760902-5600a558c4eb (vieil utilitaire)
- Rachat : 1738101996177-13110d20a973 (dépanneuse jaune + chauffeur)
- Idéalement : les télécharger dans /images pour ne plus dépendre d'Unsplash.

## Journal
- 28/12 : création du site (v1).
- 29/12 : dépôt GitHub mohamedscaler/ze-epaviste-idf créé (via Composio) + GitHub Pages activé (branche main, racine). NOTES.md exclu du site (_config.yml).
- 29/12 : menu qui passait sur 2 lignes vers 1200 px corrigé (nowrap, menu masqué sous 1100 px).
- 29/12 : logo SVG (emblème dépanneuse sur carré jaune + « ZE ÉPAVISTE / ÎLE-DE-FRANCE ») dans le menu et le pied de page ; favicon.svg = emblème seul.
- 29/12 : logo v2 inspiré de la structure du logo epavisteidf-pro.fr (pastille ronde + nom en italique gras + suffixe coloré), à nos couleurs : pastille jaune, « Ze Épaviste » blanc + « IDF » jaune.
- 29/12 : bandeau défilant jaune retiré (demande Miro).
- 29/12 : même société que L'Epaviste IDF (confirmé par Miro) → logo Centre VHU agréé + n° PR9100012D dans le hero, pied de page et mentions légales remplis (AUTO AND CO, RCS Créteil 989 480 546, 2 rue Demanieux 94600 Choisy-le-Roi).
- 29/12 : hero refait en 2 colonnes alignées comme la 1re landing (texte + badge VHU + points clés à gauche, carte formulaire verticale à droite, bord droit aligné sur le menu).
- Rappel : 2 marques de la même société sur les mêmes mots-clés Google Ads = risque « avantage injuste ».
