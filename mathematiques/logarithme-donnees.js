const notions = {
  definition: "Domaine et valeurs", calcul: "Règles de calcul", equations: "Équations et inéquations",
  derivees: "Dérivées et variations", limites: "Limites", integrales: "Primitives et intégrales"
};
const niveaux = ["Apprendre le cours", "Application simple", "Intermédiaire", "Type bac", "Défi très difficile"];

// Une question numérique facultative isole une étape vérifiable du raisonnement.
const exercices = [
  {
    id: "exposant", n: 0, t: "definition", titre: "Remonter à l’exposant",
    enonce: "Écris ln(e⁴), ln(1) et ln(1/e²) sous forme d’entiers. Explique chaque réponse par une puissance de e.",
    indice: "Écris 1 et 1/e² comme des puissances de e.",
    corr: ["Comme e⁴ est la puissance d’exposant 4, ln(e⁴) = 4.", "De e⁰ = 1 et e⁻² = 1/e², on déduit ln(1) = 0 et ln(1/e²) = −2."], test: ["Que vaut ln(1/e²) ?", -2]
  },
  {
    id: "frontiere", n: 0, t: "definition", titre: "Trouver la frontière du domaine",
    enonce: "Détermine le domaine de ln(x + 4). Parmi −5, −4 et −3, quelles valeurs peut-on utiliser ?",
    indice: "Écris une inégalité stricte avant de tester les trois nombres.",
    corr: ["x + 4 > 0 équivaut à x > −4. Le domaine est ]−4 ; +∞[.", "Seul −3 convient. À −4, l’argument vaut zéro, et à −5 il est négatif."]
  },
  {
    id: "produit", n: 0, t: "calcul", titre: "Décomposer 18",
    enonce: "Écris ln(18) à l’aide de ln(2) et de ln(3).",
    indice: "Décompose 18 en produit de facteurs premiers.",
    corr: ["18 = 2 × 3². Les facteurs sont positifs.", "ln(18) = ln(2) + ln(3²) = ln(2) + 2 ln(3)."]
  },
  {
    id: "derivee-point", n: 0, t: "derivees", titre: "Lire une pente",
    enonce: "Quelle est la pente de la tangente à la courbe de ln au point d’abscisse 4 ? Vérifie ta réponse dans le graphique du cours.",
    indice: "La pente est le nombre dérivé en 4.",
    corr: ["La fonction ln est dérivable sur ]0 ; +∞[ et ln′(x) = 1/x.", "À l’abscisse 4, la tangente a donc pour pente 1/4 = 0,25."], test: ["Pente en écriture décimale", 0.25]
  },
  {
    id: "signe", n: 0, t: "definition", titre: "Prévoir le signe sans calculatrice",
    enonce: "Donne le signe de ln(0,8), de ln(1) et de ln(5/4).",
    indice: "Situe chaque argument par rapport à 1.",
    corr: ["Comme 0 < 0,8 < 1, ln(0,8) < ln(1) = 0.", "On a ln(1) = 0 et, puisque 5/4 > 1, ln(5/4) > 0."]
  },
  {
    id: "condensation", n: 1, t: "calcul", titre: "Un seul logarithme",
    enonce: "Réduis 2 ln(3) + ln(8) − ln(6) à un seul logarithme.",
    indice: "Commence par faire entrer le coefficient 2 dans le logarithme.",
    corr: ["2 ln(3) = ln(9). On obtient ln(9 × 8/6).", "9 × 8/6 = 12, donc le résultat est ln(12)."], test: ["Argument du logarithme final", 12]
  },
  {
    id: "egalite", n: 1, t: "equations", titre: "Deux logarithmes égaux",
    enonce: "Résous ln(3x − 2) = ln(x + 4).",
    indice: "Il faut vérifier deux conditions avant d’égaler les arguments.",
    corr: ["Le domaine impose x > 2/3 et x > −4, donc x > 2/3.", "ln est injective. Ainsi 3x − 2 = x + 4, soit x = 3. Cette valeur est admissible."], test: ["Solution x", 3]
  },
  {
    id: "racine", n: 1, t: "derivees", titre: "Dériver une composée",
    enonce: "Détermine le domaine de f(x) = ln(5 − 2x), puis calcule f′(x) et son signe.",
    indice: "Le numérateur de la dérivée est la dérivée de 5 − 2x.",
    corr: ["Il faut 5 − 2x > 0, soit x < 5/2.", "Sur cet intervalle, f′(x) = −2/(5 − 2x) < 0. La fonction est strictement décroissante."]
  },
  {
    id: "aire", n: 1, t: "integrales", titre: "Une aire sous une hyperbole",
    enonce: "Calcule exactement l’aire sous y = 1/x entre x = 2 et x = 8, en unités d’aire.",
    indice: "La fonction est positive sur [2 ; 8]. Quelle primitive connais-tu ?",
    corr: ["Une primitive de 1/x est ln(x) sur cet intervalle.", "L’aire vaut ln(8) − ln(2) = ln(4) unités d’aire."]
  },
  {
    id: "asymptote", n: 1, t: "limites", titre: "Approcher une frontière",
    enonce: "Donne les limites de f(x) = ln(x − 3) aux deux bornes de son domaine. Identifie une asymptote.",
    indice: "Observe d’abord vers quoi tend x − 3.",
    corr: ["Le domaine est ]3 ; +∞[. Lorsque x → 3 par la droite, x − 3 → 0⁺ et f(x) → −∞. La droite x = 3 est une asymptote verticale.", "Lorsque x → +∞, x − 3 → +∞, donc f(x) → +∞."]
  },
  {
    id: "racine-rejetee", n: 2, t: "equations", titre: "La solution à écarter",
    enonce: "Résous ln(x − 1) + ln(x + 1) = ln(8). Compare les solutions de l’équation algébrique avec celles de l’équation de départ.",
    indice: "Le domaine initial doit rester valable après avoir regroupé les logarithmes.",
    corr: ["Les deux arguments doivent être positifs, donc x > 1.", "Sur ce domaine, (x − 1)(x + 1) = 8 donne x² = 9. Parmi −3 et 3, seul 3 vérifie x > 1."], test: ["Solution admissible", 3]
  },
  {
    id: "rapport", n: 2, t: "equations", titre: "Une inéquation avec un quotient",
    enonce: "Résous ln((x + 1)/(x − 1)) ≥ 0.",
    indice: "Compare directement le quotient à 1. Attention au signe d’un dénominateur variable.",
    corr: ["Le quotient est positif sur ]−∞ ; −1[ ∪ ]1 ; +∞[.", "Sur ce domaine le logarithme est positif ou nul si le quotient est ≥ 1. En soustrayant 1, il reste 2/(x − 1) ≥ 0. Cela donne x > 1.", "L’intersection avec le domaine est ]1 ; +∞[."]
  },
  {
    id: "variation", n: 2, t: "derivees", titre: "Le maximum de ln(x)/x",
    enonce: "Étudie les variations de g(x) = ln(x)/x sur ]0 ; +∞[. Donne son maximum exact.",
    indice: "Après dérivation, seul le signe de 1 − ln(x) compte.",
    corr: ["La règle du quotient donne g′(x) = (1 − ln(x))/x².", "Le numérateur est positif pour x < e et négatif pour x > e. Ainsi g croît jusqu’à e et décroît ensuite.", "Son maximum est g(e) = 1/e."]
  },
  {
    id: "limite-locale", n: 2, t: "limites", titre: "Reconnaître un taux d’accroissement",
    enonce: "Calcule la limite de ln(1 − 4h)/h quand h tend vers 0.",
    indice: "Pose u = −4h et fais apparaître ln(1 + u)/u.",
    corr: ["Pour h proche de 0, 1 − 4h est positif. Avec u = −4h, l’expression vaut −4 × ln(1 + u)/u.", "Le quotient tend vers ln′(1) = 1. La limite vaut donc −4."], test: ["Valeur de la limite", -4]
  },
  {
    id: "primitive", n: 2, t: "integrales", titre: "Repérer u′/u",
    enonce: "Calcule ∫ de 0 à 2 de x/(1 + x²) dx.",
    indice: "La dérivée du dénominateur est 2x. Compense le facteur 2.",
    corr: ["Comme 1 + x² > 0, une primitive est ½ ln(1 + x²).", "L’intégrale vaut ½ ln(5) − ½ ln(1) = ½ ln(5)."]
  },
  {
    id: "bac-modele", n: 3, t: "equations", titre: "Un seuil de concentration",
    enonce: "Un modèle donne C(t) = 18 × exp(−0,12t) mg/L pour t ≥ 0 en heures.",
    etapes: ["Justifie les variations de C.", "Détermine le premier instant où C(t) ≤ 5.", "Les mesures sont faites toutes les heures entières. À quelle heure le seuil sera-t-il constaté pour la première fois ?"],
    indice: "Après division par 18, passe au logarithme. Une division par un nombre négatif renverse l’inégalité.",
    corr: ["C′(t) = −2,16 exp(−0,12t) < 0. La concentration décroît de 18 vers 0.", "C(t) ≤ 5 équivaut à −0,12t ≤ ln(5/18), soit t ≥ ln(18/5)/0,12. Le premier instant est d’environ 10,67 h.", "La première heure entière qui convient est 11 h. À 10 h la concentration est encore supérieure à 5 mg/L."], test: ["Première heure entière", 11]
  },
  {
    id: "bac-etude", n: 3, t: "derivees", titre: "Étudier une courbe et son zéro",
    enonce: "Soit f(x) = x + ln(x) − 2 sur ]0 ; +∞[.",
    etapes: ["Étudie ses limites et ses variations.", "Justifie l’existence d’une unique solution de f(x) = 0.", "Encadre-la entre deux centièmes consécutifs."],
    indice: "La stricte croissance donne l’unicité. Pour l’existence, cite la continuité et deux valeurs de signes opposés.",
    corr: ["f(x) tend vers −∞ en 0⁺ et vers +∞ en +∞. De plus f′(x) = 1 + 1/x > 0.", "f est continue et strictement croissante. Comme f(1) = −1 et f(2) = ln(2) > 0, le théorème des valeurs intermédiaires et la monotonie donnent un unique zéro α.", "À la calculatrice f(1,55) ≈ −0,0117 et f(1,56) ≈ 0,0047. Ainsi 1,55 < α < 1,56. L’atelier de dichotomie permet de refaire l’encadrement."]
  },
  {
    id: "bac-integrale", n: 3, t: "integrales", titre: "Aire et valeur moyenne",
    enonce: "Sur [1 ; e], on considère la région comprise entre y = 1 et y = ln(x).",
    etapes: ["Justifie la position relative des deux courbes.", "Vérifie que F(x) = x ln(x) − x est une primitive de ln.", "Calcule l’aire de la région puis la valeur moyenne de ln sur [1 ; e]."],
    indice: "Pour l’aire, intègre la hauteur 1 − ln(x). La valeur moyenne s’obtient en divisant l’intégrale de ln par la longueur de l’intervalle.",
    corr: ["Sur [1 ; e], ln est croissante de 0 à 1. La droite y = 1 est donc au-dessus de la courbe.", "F′(x) = ln(x) + 1 − 1 = ln(x). Ainsi ∫ de 1 à e de ln(x) dx = F(e) − F(1) = 1.", "L’aire vaut (e − 1) − 1 = e − 2 unités d’aire. La valeur moyenne de ln est 1/(e − 1)."]
  },
  {
    id: "bac-suite", n: 3, t: "limites", titre: "Une suite sous un logarithme",
    enonce: "Pour tout entier n ≥ 0, uₙ = ln(1 + 3 × 0,8ⁿ).",
    etapes: ["Étudie le sens de variation et la limite de la suite.", "Détermine le premier rang pour lequel uₙ < 0,1. Donne un calcul exact avant ton arrondi."],
    indice: "Commence par appliquer l’exponentielle. À la dernière étape, ln(0,8) est négatif.",
    corr: ["La suite (0,8ⁿ) est strictement décroissante vers 0. Par croissance puis continuité de ln, uₙ décroît vers ln(1) = 0.", "uₙ < 0,1 équivaut à 0,8ⁿ < (exp(0,1) − 1)/3. En prenant les logarithmes puis en divisant par ln(0,8), on obtient n > ln((exp(0,1) − 1)/3)/ln(0,8).", "Le quotient est entre 15 et 16. Le premier rang est donc 16."], test: ["Premier rang entier", 16]
  },
  {
    id: "defi-parametre", n: 4, t: "equations", titre: "Combien de solutions selon a ?",
    enonce: "Pour chaque réel a, détermine le nombre de solutions strictement positives de ln(x) = ax. Dans le cas où il y en a deux, situe-les par rapport à 1 et à e.",
    indice: "Étudie g(x) = ln(x)/x. Tu cherches les intersections de sa courbe avec une droite horizontale.",
    corr: ["g′(x) = (1 − ln(x))/x². La fonction croît de −∞ à 1/e sur ]0 ; e], puis décroît de 1/e vers 0, en restant positive sur [e ; +∞[.", "Pour a < 0, il existe une seule solution dans ]0 ; 1[. Pour a = 0, l’unique solution est 1.", "Pour 0 < a < 1/e, il y a une solution dans ]1 ; e[ et une dans ]e ; +∞[. Pour a = 1/e, e est l’unique solution. Pour a > 1/e, il n’y en a aucune. Ces décomptes utilisent la continuité et la stricte monotonie sur chaque branche."]
  },
  {
    id: "defi-inegalite", n: 4, t: "derivees", titre: "Un encadrement plus fin de ln",
    enonce: "Pour x ≥ 1, démontre 2(x − 1)/(x + 1) ≤ ln(x) ≤ x − 1. Déduis-en un encadrement rationnel de ln(3/2), puis identifie les cas d’égalité des inégalités de départ.",
    indice: "Étudie séparément les deux différences, toutes deux nulles en 1. Pour la première, réduis la dérivée au même dénominateur.",
    corr: ["Posons d(x) = ln(x) − 2(x − 1)/(x + 1). Sa dérivée vaut 1/x − 4/(x + 1)² = (x − 1)²/[x(x + 1)²] ≥ 0. Comme d(1) = 0, la première borne suit.", "Pour h(x) = x − 1 − ln(x), h′(x) = (x − 1)/x ≥ 0 et h(1) = 0. Cela donne la seconde borne. Les deux dérivées sont strictement positives pour x > 1, donc l’égalité n’a lieu qu’en 1.", "En remplaçant x par 3/2, on trouve 2/5 < ln(3/2) < 1/2."]
  },
  {
    id: "defi-iteration", n: 4, t: "limites", titre: "Une itération qui ralentit",
    enonce: "On pose u₀ = 3 et uₙ₊₁ = 1 + ln(uₙ).",
    etapes: ["Prouve que 1 < uₙ₊₁ < uₙ pour tout n.", "Détermine la limite.", "Montre que le quotient (uₙ₊₁ − 1)/(uₙ − 1) tend vers 1."],
    indice: "Pour x > 1, compare ln(x) à 0 et à x − 1. Pour le quotient, pose hₙ = uₙ − 1.",
    corr: ["Pour x > 1, ln(x) > 0 et ln(x) < x − 1 (tangente en 1, ou étude de x − 1 − ln(x)). Ainsi 1 < 1 + ln(x) < x. Partant de u₀ = 3, une récurrence donne l’encadrement voulu.", "La suite décroît et est minorée par 1. Sa limite L ≥ 1 satisfait L = 1 + ln(L) par continuité. Pour L > 1 l’inégalité est stricte, donc L = 1.", "Avec hₙ = uₙ − 1 → 0⁺, le quotient est ln(1 + hₙ)/hₙ → 1. L’écart diminue, mais le rapport de deux écarts successifs s’approche de 1."]
  },
  {
    id: "defi-integrale", n: 4, t: "integrales", titre: "Une somme qui encadre un logarithme",
    enonce: "Pour n ≥ 1, pose Sₙ = 1/(n + 1) + … + 1/(2n). En comparant chaque terme à une intégrale de 1/x sur un intervalle de longueur 1, prouve que 0 ≤ ln(2) − Sₙ ≤ 1/(2n). Déduis la limite de Sₙ.",
    indice: "Pour k allant de n + 1 à 2n et x dans [k − 1 ; k], encadre 1/x entre 1/k et 1/(k − 1).",
    corr: ["Comme x ↦ 1/x décroît, 1/k ≤ ∫ de k − 1 à k de dx/x ≤ 1/(k − 1). La longueur de chaque intervalle vaut 1.", "La somme des intégrales vaut ln(2n) − ln(n) = ln(2). La somme des bornes inférieures est Sₙ. Celle des bornes supérieures vaut Sₙ + 1/n − 1/(2n) = Sₙ + 1/(2n).", "Donc 0 ≤ ln(2) − Sₙ ≤ 1/(2n). Par encadrement, Sₙ tend vers ln(2)."]
  }
];

// La première proposition est la réponse attendue. Le quiz mélange les choix à l’écran.
// Les flashcards reprennent les mêmes questions en rappel libre.
const questions = [
  { id: "domaine", t: "definition", q: "Quelle condition impose ln(u) dans les réels ?", choix: ["u > 0", "u ≥ 0", "u ≠ 0"], exp: "Une exponentielle est toujours strictement positive. Ni 0 ni un nombre négatif n’a de logarithme réel." },
  { id: "inverse", t: "definition", q: "Que vaut ln(exp(t)) pour t réel ?", choix: ["t", "|t|", "1/t"], exp: "exp(t) est positif pour tout t réel. Le logarithme redonne l’exposant de départ." },
  { id: "signe", t: "definition", q: "Quel est le signe de ln(2/3) ?", choix: ["Négatif", "Positif", "Nul"], exp: "On a 0 < 2/3 < 1. Par croissance, ln(2/3) < ln(1) = 0." },
  { id: "quotient", t: "calcul", q: "Pour a et b positifs, comment développer ln(a/b) ?", choix: ["ln(a) − ln(b)", "ln(a)/ln(b)", "ln(b) − ln(a)"], exp: "Écris a/b = a × b⁻¹ puis utilise les règles du produit et de la puissance." },
  { id: "carre", t: "calcul", q: "Pour x ≠ 0, quelle expression vaut toujours ln(x²) ?", choix: ["2 ln(|x|)", "2 ln(x)", "(ln(|x|))²"], exp: "x² = |x|² et |x| > 0. Si x est négatif, ln(x) n’existe pas dans les réels." },
  { id: "somme", t: "calcul", q: "Comment écrire ln(2) + ln(5) avec un seul logarithme ?", choix: ["ln(10)", "ln(7)", "ln(2/5)"], exp: "Additionner des logarithmes revient à multiplier leurs arguments positifs." },
  { id: "exponentier", t: "equations", q: "Quelle est la solution de ln(x) = −2 ?", choix: ["e⁻²", "−e²", "−2e"], exp: "Applique l’exponentielle aux deux membres. La solution e⁻² est bien positive." },
  { id: "inequation", t: "equations", q: "Quel est l’ensemble des solutions de ln(x) < 0 ?", choix: ["]0 ; 1[", "]−∞ ; 1[", "]1 ; +∞["], exp: "Il faut d’abord x > 0. Ensuite ln(x) < ln(1) équivaut à x < 1." },
  { id: "ordre", t: "equations", q: "Pour a, b > 0, à quoi équivaut ln(a) ≥ ln(b) ?", choix: ["a ≥ b", "a ≤ b", "a/b ≤ 1"], exp: "ln est strictement croissante sur ]0 ; +∞[ et conserve donc l’ordre." },
  { id: "derivee", t: "derivees", q: "Quelle est la dérivée de ln(3x + 2) sur son domaine ?", choix: ["3/(3x + 2)", "1/(3x + 2)", "ln(3)"], exp: "Avec u = 3x + 2, on a u′ = 3. La formule u′/u s’applique pour x > −2/3." },
  { id: "tangente", t: "derivees", q: "Quelle est l’équation de la tangente à ln en x = 1 ?", choix: ["y = x − 1", "y = x + 1", "y = x"], exp: "Elle passe par (1 ; 0) et sa pente vaut ln′(1) = 1." },
  { id: "concavite", t: "derivees", q: "Où se trouve la courbe de ln par rapport à ses tangentes ?", choix: ["En dessous, avec contact au point de tangence", "Au-dessus de toutes ses tangentes", "Elle traverse chaque tangente"], exp: "Sa dérivée seconde −1/x² est strictement négative sur ]0 ; +∞[. La fonction est strictement concave." },
  { id: "limite-zero", t: "limites", q: "Quelle est la limite de ln(x) quand x tend vers 0 par valeurs positives ?", choix: ["−∞", "0", "+∞"], exp: "Pour obtenir un nombre positif de plus en plus proche de 0 avec une exponentielle, l’exposant doit tendre vers −∞." },
  { id: "croissance", t: "limites", q: "Quelle est la limite de ln(x)/x lorsque x tend vers +∞ ?", choix: ["0", "1", "+∞"], exp: "Par croissance comparée, le logarithme croît plus lentement que x." },
  { id: "accroissement", t: "limites", q: "Vers quoi tend ln(1 + h)/h lorsque h tend vers 0 ?", choix: ["1", "0", "+∞"], exp: "C’est le taux d’accroissement de ln entre 1 et 1 + h. Il tend vers ln′(1) = 1." },
  { id: "primitive", t: "integrales", q: "Quelle primitive de x ↦ 2x/(1 + x²) s’annule en 0 ?", choix: ["ln(1 + x²)", "2 ln(1 + x²)", "1/(1 + x²)"], exp: "En dérivant ln(1 + x²), on retrouve 2x/(1 + x²). À x = 0 la primitive vaut ln(1) = 0." },
  { id: "integrale", t: "integrales", q: "Pour 0 < a < b, que vaut l’intégrale de 1/x entre a et b ?", choix: ["ln(b/a)", "ln(b − a)", "ln(a/b)"], exp: "Évaluer une primitive donne ln(b) − ln(a) = ln(b/a)." },
  { id: "primitive-ln", t: "integrales", q: "Quelle fonction est une primitive de ln(x) sur ]0 ; +∞[ ?", choix: ["x ln(x) − x", "1/x", "x ln(x)"], exp: "La dérivée de x ln(x) vaut ln(x) + 1. Le terme −x compense le +1." }
];

const distinctions = [
  { t: "definition", q: "Si ln(x) est négatif, alors x est négatif.", vrai: false, raison: "ln(½) ≈ −0,693 alors que ½ est positif. Distingue le signe de l’argument du signe de son image." },
  { t: "calcul", q: "Pour a et b strictement positifs, ln(a + b) = ln(a) + ln(b).", vrai: false, raison: "Avec a = b = 1, le membre de gauche vaut ln(2), celui de droite vaut 0. La somme de logarithmes correspond au produit des arguments." },
  { t: "calcul", q: "Pour x > 0, (ln(x))² et ln(x²) peuvent avoir des valeurs différentes.", vrai: true, raison: "Avec x = e, on obtient (ln(e))² = 1 et ln(e²) = 2. Repère si le carré porte sur l’image ou sur l’argument." },
  { t: "equations", q: "L’équation ln(x − 2) + ln(x + 2) = 0 a exactement le même domaine que ln(x² − 4) = 0.", vrai: false, raison: "La première impose x > 2. Dans la seconde le produit est aussi positif pour x < −2. Regrouper les logarithmes oblige à conserver le domaine initial." },
  { t: "equations", q: "Pour résoudre 0,7ⁿ < 0,1, on obtient n > ln(0,1)/ln(0,7).", vrai: true, raison: "Prendre le logarithme conserve le sens. C’est la division par ln(0,7), strictement négatif, qui l’inverse." },
  { t: "derivees", q: "La dérivée de ln(u(x)) est toujours 1/u(x) là où u est positive et dérivable.", vrai: false, raison: "La dérivée est u′(x)/u(x). Par exemple, pour u(x) = 2x, on obtient 2/(2x) = 1/x sur ]0 ; +∞[." },
  { t: "limites", q: "Même si ln(x) tend vers −∞ en 0⁺, x ln(x) tend vers 0.", vrai: true, raison: "Avec t = 1/x, x ln(x) = −ln(t)/t. Lorsque t tend vers +∞, la croissance comparée donne 0." },
  { t: "integrales", q: "Sur ]−∞ ; 0[, la fonction x ↦ ln(−x) est une primitive de 1/x.", vrai: true, raison: "Si x < 0, −x > 0. Par composition, la dérivée de ln(−x) vaut (−1)/(−x) = 1/x. Sur tout intervalle évitant 0 on peut écrire ln(|x|)." }
];
