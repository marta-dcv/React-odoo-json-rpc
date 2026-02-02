import { Request, Response } from 'express';
import { odooLogin, odooSearchRead } from '../odoo/odooClient';

export async function getViajes(req: Request, res: Response) {
  try {
    const uid = await odooLogin();

    const viajes = await odooSearchRead(
      uid,
      'viajes.viaje',
      [], 
      [
        'id',
        'titulo',
        'fecha_inicio',
        'duracion',
        'fecha_fin',
        'plazas',
        'plazas_ocupadas',
        'finalizado',
        'estado',
        'estado_display',
        'conductor_id',
        'vehiculo_id',
        'pasajeros_ids',
        'paradas_ids'
      ]
    );

    res.json(viajes);
  } catch (e) {
    console.error('Error en Odoo:', e);
    res.status(500).json({ error: 'Error obteniendo viajes' });
  }
}