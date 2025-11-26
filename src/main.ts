/**
 * Interface décrivant la structure minimale qu'un objet Véhicule doit respecter.
 * Elle force chaque implémentation à exposer trois attributs descriptifs et une
 * méthode permettant de démarrer le moteur.
 */
interface Vehicule {
  // Marque commerciale du véhicule (ex: Peugeot, Toyota, Tesla).
  make: string;
  // Modèle exact de la voiture afin de distinguer les déclinaisons (ex: 208).
  model: string;
  // Année de fabrication pour gérer les versions successives.
  year: number;
  // Méthode obligatoire pour simuler l'action de démarrer le moteur.
  start(): void;
}

/**
 * Implémentation concrète d'un véhicule, appelée Voiture, qui précise comment
 * stocker les informations de base et comment démarrer son moteur.
 */
class Voiture implements Vehicule {
  /**
   * Construit une nouvelle voiture en initialisant les propriétés obligatoires.
   * L'utilisation de paramètres publics crée automatiquement les attributs.
   */
  constructor(
    public make: string,
    public model: string,
    public year: number
  ) {}

  /**
   * Démarre le moteur en affichant deux messages distincts afin de prouver que
   * l'interface est respectée et que la classe ajoute son propre message.
   */
  start(): void {
    console.log("Engine started");
    console.log("Car engine started");
  }
}

// Instanciation d'une voiture d'exemple avec des valeurs cohérentes.
const maVoiture = new Voiture("Peugeot", "208", 2023);
// Appel de la méthode pour vérifier que les logs s'affichent dans la console.
maVoiture.start();
