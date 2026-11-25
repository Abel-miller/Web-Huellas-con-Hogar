import { Injectable, Logger } from '@nestjs/common';

export interface NewRequestNotification {
  trackingCode: string;
  animalName: string;
  applicantName: string;
}

/**
 * Aviso al refugio cuando llega una solicitud nueva.
 *
 * TODO(Dev 2): enviar correo real (SMTP o servicio de correo) a SHELTER_NOTIFY_EMAIL y
 * confirmación al adoptante. Por ahora solo registra el evento. Ya está llamado desde
 * el servicio de solicitudes, y un fallo aquí nunca debe impedir guardar la solicitud.
 */
@Injectable()
export class NotificationsService {
  private readonly logger = new Logger(NotificationsService.name);

  async notifyNewRequest(info: NewRequestNotification): Promise<void> {
    // Sin datos personales en el log: solo código y animal.
    this.logger.log('Nueva solicitud de adopción', {
      trackingCode: info.trackingCode,
      animal: info.animalName,
    });
  }
}
