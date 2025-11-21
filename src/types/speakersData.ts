// src/data/types/speakersData.ts
export interface Speaker {
  id: number;
  nombre: string;
  rol: string;
  empresa?: string;
  imagen: string;
  horario: string;
  tipoEvento:
    | "Conferencia"
    | "Panel"
    | "Inauguración"
    | "Networking"
    | "Clausura";
  descripcion?: string;
  redes?: {
    twitter?: string;
    linkedin?: string;
    web?: string;
  };
}
