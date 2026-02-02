export interface Viaje {
  id: number;
  titulo: string;
  fecha_inicio: string;
  fecha_fin: string;  
  duracion: number;
  plazas: number;
  plazas_ocupadas: number;
  finalizado: boolean;
  estado: 'planeado' | 'en_curso' | 'finalizado';
  estado_display: string;
  nota_media: number;

  conductor_id?: {
    id: number;
    name: string;
  } | null;

  vehiculo_id: {
    id: number;
    name: string;
  };

  pasajeros_ids: Array<{
    id: number;
    name: string;
  }>;

  paradas_ids?: Array<{
    id: number;
    name: string;
  }>;
}
