/*
  DONNEES DU SUIVI DES PRIX - E.Leclerc Tignieu-Jameyzieu
  Fichier texte lu automatiquement par evolution_prix_leclerc.html a son ouverture.
  A garder dans le MEME DOSSIER que la page HTML (copier les deux fichiers ensemble).
  Mis a jour a chaque nouvelle analyse de tickets : ne pas renommer le fichier.

  tickets     : un par ticket (date jj/mm/aa, nombre d'articles recurrents,
                total recurrents 'brut', total recurrents a prix fixe 'fix')
  produits    : un par produit recurrent. type = UP (hausse), DOWN (baisse/promo),
                VAR (poids variable) ou STABLE. first/last = premier/dernier prix.
                Champs facultatifs : court (libelle court), note (precision affichee).
  trajectoires: courbes du graphique des produits a prix variable (une valeur par
                ticket, null = produit absent du ticket).
  Les totaux, KPI et syntheses de la page sont recalcules a partir de ces donnees.
*/
window.PRIX_LECLERC_DATA = {
  "version": 1,
  "magasin": "E.Leclerc Tignieu-Jameyzieu",
  "miseAJour": "2026-12-12",
  "tickets": [
    {"date": "03/10/26", "articles": 29, "brut": 45.1, "fix": 39.56},
    {"date": "10/10/26", "articles": 24, "brut": 42.41, "fix": 25.73},
    {"date": "17/10/26", "articles": 21, "brut": 73.77, "fix": 40.12},
    {"date": "21/10/26", "articles": 5, "brut": 13.43, "fix": 13.43},
    {"date": "24/10/26", "articles": 21, "brut": 50.56, "fix": 33.8},
    {"date": "07/11/26", "articles": 24, "brut": 53.12, "fix": 43.05},
    {"date": "14/11/26", "articles": 30, "brut": 66.14, "fix": 53.43},
    {"date": "20/11/26", "articles": 22, "brut": 51.71, "fix": 38.31},
    {"date": "28/11/26", "articles": 17, "brut": 51.61, "fix": 24.04},
    {"date": "05/12/26", "articles": 25, "brut": 63.51, "fix": 46.05}
  ],
  "produits": [
    {"name": "CAROTTE PDP CAT1 BARQUETTE 1KG", "cat": "Légumes", "type": "UP", "first": 1.09, "last": 1.49, "history": ["20/11: 1,09€", "05/12: 1,49€"]},
    {"name": "POMME DE TERRE 5KG", "cat": "Légumes", "type": "UP", "first": 3.99, "last": 4.99, "history": ["03/10: 3,99€", "07/11: 4,99€", "20/11: 4,99€"], "court": "Pomme de terre"},
    {"name": "FLORELLI GRISSINI SESAME 250G", "cat": "Épicerie Salée", "type": "UP", "first": 2.04, "last": 2.25, "history": ["17/10: 2,04€", "20/11: 2,25€"]},
    {"name": "ECO+ TORSADES 1KG", "cat": "Épicerie Salée", "type": "UP", "first": 0.92, "last": 0.99, "history": ["24/10: 0,92€", "28/11: 0,99€"]},
    {"name": "ECO+ THON NAT LISTAO 1/4", "cat": "Conserves", "type": "UP", "first": 0.99, "last": 1.02, "history": ["10/10: 0,99€", "07/11: 1,02€", "20/11: 1,02€"]},
    {"name": "SALADE BATAVIA BLONDE", "cat": "Légumes", "type": "DOWN", "first": 1.79, "last": 1.19, "history": ["03/10: 1,79€", "07/11: 1,19€", "20/11: 1,19€", "28/11: 1,00€", "05/12: 1,19€"], "court": "Salade Batavia"},
    {"name": "R DEO BILLE GRENADE 50ML", "cat": "Parfumerie", "type": "DOWN", "first": 0.99, "last": 0.85, "history": ["17/10: 0,99€", "14/11: 0,85€"]},
    {"name": "DORITOS SCE CREAM GUACAM 270G", "cat": "Épicerie Salée", "type": "DOWN", "first": 2.45, "last": 2.32, "history": ["17/10: 2,45€", "20/11: 2,32€"]},
    {"name": "ECO+ SUCR POUDR SACH 2BOX-1KG", "cat": "Épicerie Sucrée", "type": "DOWN", "first": 0.77, "last": 0.75, "history": ["17/10: 0,77€", "28/11: 0,75€"]},
    {"name": "R DELISSE CREME 30% 3X20CL", "cat": "Crèmerie LS", "type": "DOWN", "first": 2.61, "last": 2.6, "history": ["17/10: 2,61€", "14/11: 2,60€", "20/11: 2,60€", "28/11: 2,60€"]},
    {"name": "CHAMPIGNON DE PARIS BLANC BARQ", "cat": "Légumes", "type": "DOWN", "first": 2.49, "last": 2.49, "history": ["17/10: 2,49€", "14/11: 2,49€", "28/11: 1,59€ (promo)", "05/12: 2,49€"], "note": "promo 1,59 € le 28/11"},
    {"name": "PORC ROUELLE DE JAMBON A ROTIR", "cat": "Boucherie LS", "type": "VAR", "first": 3.69, "last": 8.47, "history": ["24/10: 3,69€ / 6,60€", "28/11: 7,87€ / 8,47€"]},
    {"name": "COURGE POTIMARRON", "cat": "Légumes", "type": "VAR", "first": 1.39, "last": 2.19, "history": ["24/10: 1,39€", "28/11: 2,19€"]},
    {"name": "CHARCUTERIE TRAD", "cat": "Charcuterie Trad", "type": "VAR", "first": 4.3, "last": 6.33, "history": ["10/10: 4,30€/4,90€", "24/10: 5,08€", "07/11: 10,07€", "14/11: 3,36€", "20/11: 13,40€", "28/11: 7,80€", "05/12: 6,33€"]},
    {"name": "RAISIN BLANC", "cat": "Fruits", "type": "VAR", "first": 5.54, "last": 6.23, "history": ["03/10: 5,54€", "10/10: 6,23€"]},
    {"name": "FILET DE SAUMON", "cat": "Poissonnerie", "type": "VAR", "first": 22.49, "last": 9.35, "history": ["17/10: 22,49€", "14/11: 9,35€"]},
    {"name": "ECO+ 10 STEAK HACHE 20%MG KG", "cat": "Surgelés Salés", "type": "VAR", "first": 11.16, "last": 11.13, "history": ["17/10: 11,16€", "05/12: 11,13€"]},
    {"name": "ECO+ CHOUX FLEURS KG", "cat": "Surgelés Salés", "type": "VAR", "first": 1.25, "last": 1.24, "history": ["10/10: 1,25€", "28/11: 1,24€"]},
    {"name": "BAGUETTE TRADITION 3 PLUS 1", "cat": "Boulangerie", "type": "STABLE", "first": 2.85, "last": 2.85, "history": ["8 tickets (03/10 au 05/12): 2,85€"]},
    {"name": "ECO+ FROMAGE FRAIS 3% KG", "cat": "Crèmerie LS", "type": "STABLE", "first": 1.79, "last": 1.79, "history": ["6 tickets (03/10 au 05/12): 1,79€"]},
    {"name": "ECO+ LAIT UHT 1/2E BRIQUE 6X1L", "cat": "Crèmerie LS", "type": "STABLE", "first": 5.52, "last": 5.52, "history": ["24/10, 07/11, 14/11, 28/11: 5,52€"]},
    {"name": "R LAIT ENTIER BRIK 1L 2X1/2P", "cat": "Crèmerie LS", "type": "STABLE", "first": 1.08, "last": 1.08, "history": ["03/10, 24/10, 14/11, 05/12: 1,08€"]},
    {"name": "ECO+ MOZZARELLA 18%MG 125G", "cat": "Fromages LS", "type": "STABLE", "first": 0.71, "last": 0.71, "history": ["03/10, 10/10, 17/10, 07/11: 0,71€"]},
    {"name": "R EPINARDS EN BRANCHES KG", "cat": "Surgelés Salés", "type": "STABLE", "first": 1.29, "last": 1.29, "history": ["03/10, 24/10, 07/11, 28/11: 1,29€"]},
    {"name": "ECO+ OEUFS FRAIS SOL X10", "cat": "Crèmerie LS", "type": "STABLE", "first": 1.81, "last": 1.81, "history": ["17/10: 1,81€", "07/11: 1,81€", "14/11: 1,82€", "05/12: 1,81€"]},
    {"name": "ECO+ COULOMMIERS 24%MG 320G", "cat": "Fromages LS", "type": "STABLE", "first": 1.77, "last": 1.77, "history": ["10/10, 07/11, 28/11: 1,77€"]},
    {"name": "ECO+ EMMENTAL RAPE 28% MG KG", "cat": "Fromages LS", "type": "STABLE", "first": 6.99, "last": 6.99, "history": ["24/10, 14/11, 05/12: 6,99€"]},
    {"name": "ECO+ PENNE RIGATE 1KG", "cat": "Épicerie Salée", "type": "STABLE", "first": 0.99, "last": 0.99, "history": ["10/10, 24/10, 28/11: 0,99€"]},
    {"name": "CIRIO COULIS DE TOMATES 3X200G", "cat": "Épicerie Salée", "type": "STABLE", "first": 0.92, "last": 0.92, "history": ["10/10, 07/11, 14/11: 0,92€"]},
    {"name": "IGP COMTE TOLOSAN ECO 75CL", "cat": "Vins", "type": "STABLE", "first": 1.99, "last": 1.99, "history": ["03/10, 20/11, 28/11: 1,99€"]},
    {"name": "R GOURDES POMME SSA 4X90G", "cat": "Épicerie Sucrée", "type": "STABLE", "first": 0.99, "last": 0.99, "history": ["03/10, 10/10, 14/11: 0,99€"]},
    {"name": "R GOURDE POM POIRE ALL 4X90G", "cat": "Épicerie Sucrée", "type": "STABLE", "first": 1.49, "last": 1.49, "history": ["03/10, 10/10, 14/11: 1,49€"]},
    {"name": "R PAIN MIE EX MOEL NAT SSA500", "cat": "Épicerie Sucrée", "type": "STABLE", "first": 0.99, "last": 0.99, "history": ["10/10, 20/11, 05/12: 0,99€"]},
    {"name": "BACON FUME 12T ECO+ 150G", "cat": "Charcuterie LS", "type": "STABLE", "first": 1.26, "last": 1.26, "history": ["17/10, 14/11: 1,26€"]},
    {"name": "BIERE NINKASI FLOWER LAGER 75CL", "cat": "Boissons", "type": "STABLE", "first": 4.9, "last": 4.9, "history": ["17/10, 21/10: 4,90€"]},
    {"name": "CAROTTE ECO+ CAT-2 SACHET 2KG", "cat": "Légumes", "type": "STABLE", "first": 2.49, "last": 2.49, "history": ["10/10, 17/10: 2,49€"]},
    {"name": "CUISSES DE PLT JNE 1,1KG ECO+", "cat": "Volaille LS", "type": "STABLE", "first": 4.39, "last": 4.39, "history": ["10/10, 17/10: 4,39€"]},
    {"name": "ECO+ CACAHUETES GRIL SEC 150G", "cat": "Épicerie Salée", "type": "STABLE", "first": 0.44, "last": 0.44, "history": ["17/10, 20/11: 0,44€"]},
    {"name": "ECO+ RIZ LONG ETUVE 1KG", "cat": "Épicerie Salée", "type": "STABLE", "first": 1.33, "last": 1.33, "history": ["10/10, 24/10: 1,33€"]},
    {"name": "ECO+ TAB CHOC NOIR 5X100G", "cat": "Épicerie Sucrée", "type": "STABLE", "first": 3.78, "last": 3.78, "history": ["17/10, 07/11: 3,78€"]},
    {"name": "ECO+ TOMAT ENTIERE PELEE 1/2", "cat": "Conserves", "type": "STABLE", "first": 0.45, "last": 0.45, "history": ["03/10, 17/10: 0,45€"]},
    {"name": "ECO+ TOMATES PUREE BRIQ 500G", "cat": "Épicerie Salée", "type": "STABLE", "first": 0.44, "last": 0.44, "history": ["24/10, 14/11: 0,44€"]},
    {"name": "IGP PAYS D'OC MERLOT RGE 75CL", "cat": "Vins", "type": "STABLE", "first": 2.25, "last": 2.25, "history": ["03/10, 20/11: 2,25€"]},
    {"name": "LES MAYO CLASSIQUE POT 475G", "cat": "Épicerie Salée", "type": "STABLE", "first": 2.18, "last": 2.18, "history": ["24/10, 20/11: 2,18€"]},
    {"name": "OIGNON JAUNE ECO+ FILET 1.5KG", "cat": "Légumes", "type": "STABLE", "first": 1.69, "last": 1.69, "history": ["03/10, 20/11: 1,69€"]},
    {"name": "PATE FEUILLETEE RECTANGULAIRE 230G", "cat": "Traiteur LS", "type": "STABLE", "first": 1.29, "last": 1.29, "history": ["21/10, 24/10: 1,29€"]},
    {"name": "QUENELLES X6 240G COTE TABLE", "cat": "Traiteur LS", "type": "STABLE", "first": 1.21, "last": 1.21, "history": ["10/10, 14/11: 1,21€"]},
    {"name": "R BEURRE GASTRONOM DOUX 250G", "cat": "Crèmerie LS", "type": "STABLE", "first": 2.35, "last": 2.35, "history": ["14/11, 05/12: 2,35€"]},
    {"name": "R BROCOLIS FLEURETTES 900G", "cat": "Surgelés Salés", "type": "STABLE", "first": 1.98, "last": 1.98, "history": ["14/11, 05/12: 1,98€"]},
    {"name": "R CORNICHONS EF 720ML", "cat": "Épicerie Salée", "type": "STABLE", "first": 1.65, "last": 1.65, "history": ["03/10, 20/11: 1,65€"]},
    {"name": "R FLAGEOLETS VERTS EF 4/4", "cat": "Conserves", "type": "STABLE", "first": 1.47, "last": 1.47, "history": ["10/10, 05/12: 1,47€"]},
    {"name": "R FROM TARTINER AFH 24% 150G", "cat": "Fromages LS", "type": "STABLE", "first": 1.29, "last": 1.29, "history": ["24/10, 20/11: 1,29€"]},
    {"name": "R GOURDES POMME ALL 12X90G", "cat": "Épicerie Sucrée", "type": "STABLE", "first": 2.7, "last": 2.7, "history": ["24/10, 28/11: 2,70€"]},
    {"name": "R HARICOT VERT EXTRA FIN KG", "cat": "Surgelés Salés", "type": "STABLE", "first": 1.85, "last": 1.85, "history": ["14/11, 05/12: 1,85€"]},
    {"name": "R LES CROISES RICOTTA 250G", "cat": "Fromages LS", "type": "STABLE", "first": 1.29, "last": 1.29, "history": ["03/10, 07/11: 1,29€"]},
    {"name": "R LING ADOUC REVE FRAICH X20", "cat": "Droguerie", "type": "STABLE", "first": 1.69, "last": 1.69, "history": ["24/10, 20/11: 1,69€"]},
    {"name": "R MAIS CROQUANT 1/2", "cat": "Conserves", "type": "STABLE", "first": 0.85, "last": 0.85, "history": ["03/10, 10/10: 0,85€"]},
    {"name": "R MINI COOKIES 160G", "cat": "Épicerie Sucrée", "type": "STABLE", "first": 1.5, "last": 1.5, "history": ["10/10, 14/11: 1,50€"]},
    {"name": "R TORTILLAS CHIPS NAT 150G", "cat": "Épicerie Salée", "type": "STABLE", "first": 0.55, "last": 0.55, "history": ["17/10, 21/10: 0,55€"]},
    {"name": "R ORANGE JAFAD S/PULPE PET 1L", "cat": "Boissons", "type": "STABLE", "first": 1.99, "last": 1.99, "history": ["03/10, 07/11: 1,99€"]},
    {"name": "R PUR JUS D ANANAS BRIQUE 1L", "cat": "Boissons", "type": "STABLE", "first": 2.0, "last": 2.0, "history": ["07/11, 20/11: 2,00€"]},
    {"name": "SIGNAL NATURE ELEMENT HER 75ML", "cat": "Parfumerie", "type": "STABLE", "first": 3.15, "last": 3.15, "history": ["14/11, 05/12: 3,15€"]}
  ],
  "trajectoires": [
    {"label": "Pomme de terre 5kg", "color": "#dc2626", "data": [3.99, null, null, null, null, 4.99, null, 4.99, null, null]},
    {"label": "Salade Batavia", "color": "#16a34a", "data": [1.79, null, null, null, null, 1.19, null, 1.19, 1.0, 1.19]},
    {"label": "Champignons Paris", "color": "#2563eb", "data": [null, null, 2.49, null, null, null, 2.49, null, 1.59, 2.49]},
    {"label": "Carotte PDP 1kg", "color": "#f39200", "data": [null, null, null, null, null, null, null, 1.09, null, 1.49]},
    {"label": "Eco+ Torsades 1kg", "color": "#7c3aed", "data": [null, null, null, null, 0.92, null, null, null, 0.99, null]}
  ]
};
