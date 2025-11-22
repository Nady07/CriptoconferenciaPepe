export interface Sponsor {
  name: string;
  logo: string;
  slogan?: string;
  description?: string;
  features: string[];
  badge: string;
  type: 'main' | 'gold' | 'silver';
  url?: string;
  // Propiedades opcionales para compatibilidad
  icon?: string;
  platform?: string;
  buttonText?: string;
}

export interface SponsorsData {
  sponsors: {
    main: Sponsor[];
    gold: Sponsor[];
    silver: Sponsor[];
  };
}