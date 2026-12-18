TROUSSE À OUTILS (PLANS DE CLASSE + POINTS) : VERSION TÉLÉPHONE
==============================================================

Cette version fonctionne sans Claude et sans ordinateur. Une fois installée,
elle s'ouvre depuis l'écran d'accueil du téléphone et marche même sans réseau.
Les données (élèves, plans, emploi du temps) restent dans le téléphone :
rien n'est envoyé sur internet.


1. METTRE L'APP EN LIGNE (une seule fois)
-----------------------------------------
Pour s'installer sur un téléphone, une app web doit être disponible à une
adresse https. Le dossier ne contient que du code, aucune donnée d'élève.
Deux possibilités gratuites :

  Netlify
    - Créez un compte gratuit sur netlify.com.
    - Allez sur app.netlify.com/drop et glissez-y le dossier « plans-de-classe ».
    - Vous obtenez une adresse du type https://xxxx.netlify.app

  GitHub Pages
    - Créez un compte gratuit sur github.com, puis un dépôt (par ex. « plans »).
    - Envoyez-y les fichiers du dossier (bouton « Add file » > « Upload files »).
    - Settings > Pages > Branch : main > Save.
    - Vous obtenez une adresse du type https://votrenom.github.io/plans/

Gardez tous les fichiers ensemble (index.html, sw.js, manifest.webmanifest,
icônes). Ce fichier LISEZMOI n'est pas nécessaire en ligne.


2. INSTALLER SUR LE TÉLÉPHONE
-----------------------------
  iPhone : ouvrez l'adresse dans Safari > bouton Partager > « Sur l'écran
           d'accueil ».
  Android : ouvrez l'adresse dans Chrome > menu ⋮ > « Installer l'application »
           (ou « Ajouter à l'écran d'accueil »).

Ouvrez ensuite toujours l'app depuis son icône : c'est ce qui garde les données
durablement sur le téléphone.


3. REPRENDRE VOS DONNÉES DE LA VERSION CLAUDE
---------------------------------------------
  - Dans la version Claude : onglet Sauvegarde > « Télécharger (.json) » (ou « Télécharger une sauvegarde »).
  - Envoyez ce fichier sur le téléphone (mail à vous-même, Drive, AirDrop…).
  - Dans l'app du téléphone : onglet Sauvegarde > « Restaurer ».

Vous pouvez aussi repartir de zéro directement sur le téléphone :
  - Emploi du temps : ouvrez votre lien iCal Pronote dans le navigateur du
    téléphone et enregistrez le fichier .ics (sur iPhone : appui long sur le
    lien > « Télécharger le fichier lié »), puis Import EDT > « Importer le fichier .ics ».
  - Élèves : Import élèves > une classe > « Importer un CSV ».


4. À SAVOIR
-----------
  - Le téléphone et l'ordinateur ne se synchronisent pas : pour passer de l'un
    à l'autre, utilisez Sauvegarde (Télécharger puis Restaurer).
  - Téléchargez une sauvegarde de temps en temps : si l'app est désinstallée ou
    le téléphone changé, c'est elle qui permet de tout retrouver.
  - Mettre à jour l'app plus tard : remplacez les fichiers en ligne par la
    nouvelle version ; le téléphone la prend au prochain lancement avec réseau.
