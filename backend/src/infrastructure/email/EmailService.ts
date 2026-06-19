import nodemailer from 'nodemailer';
import { z } from 'zod';
import type SMTPTransport from 'nodemailer/lib/smtp-transport/index.js';

import { AppConfig } from '../../common/AppConfig.js';


export class EmailService {
  private transporter: nodemailer.Transporter<SMTPTransport.SentMessageInfo>;

  public constructor() {
    const options: SMTPTransport.Options = {
      host: AppConfig.Smtp.SMTP_HOST,
      port: AppConfig.Smtp.SMTP_PORT,
      secure: AppConfig.Smtp.SMTP_SECURE,
      auth: {
        user: AppConfig.Smtp.SMTP_USERNAME,
        pass: AppConfig.Smtp.SMTP_PASSWORD,
      }
    };
    this.transporter = nodemailer.createTransport(options);
  }

  public async send(to: string, subject: string, body?: string): Promise<void> {
    await this.transporter.sendMail({
      from: AppConfig.Smtp.SMTP_FROM,
      to,
      subject,
      html: body,
    });
  }
};