import nodemailer from 'nodemailer';

const transporter = nodemailer.createTransport({
  host: process.env.SMTP_HOST,
  port: Number(process.env.SMTP_PORT) || 587,
  secure: Number(process.env.SMTP_PORT) === 465, // true for port 465, false for others
  auth: {
    user: process.env.SMTP_USER,
    pass: process.env.SMTP_PASS,
  },
});

/**
 * Sends a password reset email to the Super Admin.
 * @param toEmail  - Recipient address (Super Admin email)
 * @param resetLink - The full reset URL including the plain token
 */
export const sendResetEmail = async (toEmail: string, resetLink: string): Promise<void> => {
  const mailOptions = {
    from: `"Bail Gada Admin" <${process.env.SMTP_FROM}>`,
    to: toEmail,
    subject: 'Super Admin Password Reset',
    html: `
      <!DOCTYPE html>
      <html lang="en">
      <head>
        <meta charset="UTF-8" />
        <meta name="viewport" content="width=device-width, initial-scale=1.0" />
        <title>Super Admin Password Reset</title>
      </head>
      <body style="margin:0;padding:0;background:#f8fafc;font-family:system-ui,-apple-system,sans-serif;">
        <table width="100%" cellpadding="0" cellspacing="0" style="padding:40px 20px;">
          <tr>
            <td align="center">
              <table width="500" cellpadding="0" cellspacing="0" style="background:#ffffff;border-radius:16px;border:1px solid #e2e8f0;overflow:hidden;">
                <tr>
                  <td style="background:#111827;padding:24px 32px;text-align:center;">
                    <h1 style="margin:0;color:#ffffff;font-size:18px;font-weight:700;letter-spacing:-0.3px;">🔐 Password Reset Request</h1>
                  </td>
                </tr>
                <tr>
                  <td style="padding:32px;">
                    <p style="margin:0 0 16px;color:#374151;font-size:15px;line-height:1.6;">
                      You requested a password reset for your <strong>Super Admin</strong> account.
                      Click the button below to set a new password.
                    </p>
                    <p style="margin:0 0 28px;color:#374151;font-size:15px;line-height:1.6;">
                      This link will <strong>expire in 15 minutes</strong>.
                    </p>
                    <table width="100%" cellpadding="0" cellspacing="0">
                      <tr>
                        <td align="center">
                          <a href="${resetLink}"
                            style="display:inline-block;background:#111827;color:#ffffff;text-decoration:none;font-weight:700;font-size:14px;padding:14px 32px;border-radius:10px;letter-spacing:0.3px;">
                            Reset Password
                          </a>
                        </td>
                      </tr>
                    </table>
                    <p style="margin:28px 0 0;font-size:12px;color:#9ca3af;line-height:1.6;">
                      If you did not request a password reset, please ignore this email.
                      Your password will remain unchanged.
                    </p>
                    <hr style="margin:24px 0;border:none;border-top:1px solid #f1f5f9;" />
                    <p style="margin:0;font-size:11px;color:#d1d5db;">
                      If the button above does not work, copy and paste this URL into your browser:<br />
                      <span style="color:#6b7280;word-break:break-all;">${resetLink}</span>
                    </p>
                  </td>
                </tr>
              </table>
            </td>
          </tr>
        </table>
      </body>
      </html>
    `,
  };

  await transporter.sendMail(mailOptions);
};
