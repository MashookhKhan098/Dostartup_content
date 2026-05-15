import { NextResponse } from 'next/server';
import nodemailer from 'nodemailer';

export async function POST(request: Request) {
  try {
    const data = await request.json();
    const {
      firstName, lastName, email, phone, university,
      message, transparency, ethics, category, role,
      resumeContent, resumeName,
      skillCertContent, skillCertName,
      extraCertContent, extraCertName
    } = data;

    const CMS_URL = process.env.NEXT_PUBLIC_COCKPIT_URL;
    const TOKEN = process.env.NEXT_PUBLIC_COCKPIT_API_KEY;

    // 1. Save to Cockpit formdata collection
    if (CMS_URL && TOKEN) {
      try {
        const cockpitPayload = {
          data: {
            "first name": firstName,
            "last name": lastName,
            "email": email,
            "phone number": phone,
            "college name / current company name": university,
            "Role": role,
            "role": role,
            "why you want to join us ?": message,
            "category": category,
            "How do you ensure transparency and accountability in your deliverables?": transparency,
            "How do you handle quality, honesty, and ethics when working independently?": ethics
          }
        };

        const cockpitRes = await fetch(`${CMS_URL}/api/content/item/formdata?token=${TOKEN}`, {
          method: 'POST',
          headers: { 'Content-Type': 'application/json' },
          body: JSON.stringify(cockpitPayload)
        });

        if (!cockpitRes.ok) {
          const errText = await cockpitRes.text();
          console.error('Cockpit save error:', errText);
        }
      } catch (cockpitErr) {
        console.error('Failed to save to Cockpit:', cockpitErr);
      }
    }

    // 2. Send Email Notifications
    if (process.env.SMTP_EMAIL && process.env.SMTP_APP_PASSWORD) {
      const transporter = nodemailer.createTransport({
        service: 'gmail',
        auth: {
          user: process.env.SMTP_EMAIL,
          pass: process.env.SMTP_APP_PASSWORD,
        },
      });

      const attachments = [];
      if (resumeContent) {
        attachments.push({
          filename: resumeName || 'resume.pdf',
          content: Buffer.from(resumeContent, 'base64')
        });
      }
      if (skillCertContent) {
        attachments.push({
          filename: skillCertName || 'skill-certificate.pdf',
          content: Buffer.from(skillCertContent, 'base64')
        });
      }
      if (extraCertContent) {
        attachments.push({
          filename: extraCertName || 'additional-document.pdf',
          content: Buffer.from(extraCertContent, 'base64')
        });
      }

      // Email to Admin
      const adminMailOptions = {
        from: `"Careers Portal" <${process.env.SMTP_EMAIL}>`,
        to: process.env.NOTIFICATION_EMAIL || process.env.SMTP_EMAIL,
        subject: `New Application: ${firstName} ${lastName} - ${role}`,
        html: `
          <div style="font-family: sans-serif; line-height: 1.6; color: #333;">
            <h2 style="color: #C15F3C;">New Career Application</h2>
            <p><strong>Applicant:</strong> ${firstName} ${lastName}</p>
            <p><strong>Email:</strong> ${email}</p>
            <p><strong>Phone:</strong> ${phone}</p>
            <p><strong>Institution/Company:</strong> ${university}</p>
            <p><strong>Applied For:</strong> ${role} (${category})</p>
            <hr style="border: 0; border-top: 1px solid #eee; margin: 20px 0;" />
            <h3>Questionnaire Responses:</h3>
            <p><strong>Why join us:</strong><br/> ${message}</p>
            <p><strong>Transparency & Accountability:</strong><br/> ${transparency}</p>
            <p><strong>Honesty & Ethics:</strong><br/> ${ethics}</p>
            <br/>
            <p style="font-size: 12px; color: #999;">Attachments are included in this email.</p>
          </div>
        `,
        attachments
      };

      // Thank You Email to Applicant
      const userMailOptions = {
        from: `"DoStartup Team" <${process.env.SMTP_EMAIL}>`,
        to: email,
        subject: `Application Received - ${role}`,
        html: `
          <div style="font-family: sans-serif; line-height: 1.6; color: #333;">
            <h3>Hi ${firstName},</h3>
            <p>Thank you for your interest in joining <strong>DoStartup</strong>! We have successfully received your application for the <strong>${role}</strong> position.</p>
            <p>Our recruitment team will review your profile and get back to you if there's a match. Due to the high volume of applications, this may take a few days.</p>
            <br/>
            <p>Best Regards,</p>
            <p><strong>Team DoStartup</strong></p>
          </div>
        `
      };

      await Promise.all([
        transporter.sendMail(adminMailOptions),
        transporter.sendMail(userMailOptions)
      ]);
    } else {
      console.warn('SMTP credentials missing. Emails not sent.');
    }

    return NextResponse.json({ success: true });
  } catch (error: any) {
    console.error('Application Processing Error:', error);
    return NextResponse.json({ success: false, error: 'Internal Server Error', details: error.message }, { status: 500 });
  }
}
