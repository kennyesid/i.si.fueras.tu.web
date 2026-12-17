export class EmailService {
  static async sendConfirmationEmail(to: string, subject: string, body: string) {
    console.info("[EmailService] Notificación:", { to, subject, preview: body.slice(0, 60) });
    return { sent: true };
  }
}
