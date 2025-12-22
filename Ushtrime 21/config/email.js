import nodemailer from "nodemailer";
import dotenv from "dotenv";

dotenv.config();

const transporter = nodemailer.createTransport({
  service: "gmail",
  auth: {
    user: process.env.EMAIL,
    pass: process.env.EMAIL_PASSWORD,
  },
});
console.log(process.env.EMAIL, "email");
console.log(process.env.EMAIL_PASSWORD, "email password");

export const sendWellcomeEmail = async (toEmail, name) => {
  try {
    const info = await transporter.sendMail({
      from: `"Sport Zone" <${process.env.EMAIL}>`,
      to: toEmail,
      subject: "Wellcome to Our Sport Zone App",
      html: `
                <!DOCTYPE html>
                <html lang="sq">
                <head>
                    <meta charset="UTF-8" />
                    <meta name="viewport" content="width=device-width, initial-scale=1.0" />
                    <title>Mirësevjen në Sport Zone</title>
                </head>
                <body style="margin:0; padding:0; background-color:#f3f4f6; font-family:Arial, Helvetica, sans-serif;">
                    <table role="presentation" width="100%" cellpadding="0" cellspacing="0" style="background-color:#f3f4f6; padding:20px 0;">
                    <tr>
                        <td align="center">
                        <table role="presentation" width="100%" cellpadding="0" cellspacing="0" style="max-width:600px; background:#ffffff; border-radius:12px; overflow:hidden; box-shadow:0 10px 30px rgba(0,0,0,0.06);">
                            
                            <!-- Header -->
                            <tr>
                            <td align="center" style="background:linear-gradient(135deg,#2563eb,#16a34a); padding:24px 16px;">
                                <h1 style="margin:0; font-size:26px; color:#ffffff; letter-spacing:1px;">
                                Sport Zone
                                </h1>
                                <p style="margin:8px 0 0; color:#e5e7eb; font-size:14px;">
                                Rezervo sallat e lojës shpejt dhe lehtë
                                </p>
                            </td>
                            </tr>

                            <!-- Body -->
                            <tr>
                            <td style="padding:24px 24px 16px;">
                                <h2 style="margin:0 0 12px; font-size:20px; color:#111827;">
                                Përshendetje, ${name}! 👋
                                </h2>
                                <p style="margin:0 0 12px; font-size:14px; color:#4b5563; line-height:1.6;">
                                Mirësevjen në <strong>Sport Zone</strong> – aplikacioni yt për rezervimin e 
                                <strong>sallave të lojës</strong>, futsall, basketboll, volejboll dhe më shumë.
                                </p>
                                <p style="margin:0 0 12px; font-size:14px; color:#4b5563; line-height:1.6;">
                                Nga tani mund të:
                                </p>
                                <ul style="margin:0 0 16px 18px; padding:0; font-size:14px; color:#4b5563; line-height:1.6;">
                                <li>Shikosh sallat e lira në kohë reale</li>
                                <li>Rezervosh orare brenda pak klikimeve</li>
                                <li>Menaxhosh rezervimet e tua në një vend</li>
                                </ul>
                                <p style="margin:0 0 16px; font-size:14px; color:#4b5563; line-height:1.6;">
                                Fillo tani me rezervimin e sallës tënde të preferuar dhe organizo lojën me shoqërinë pa stres.
                                </p>

                                <!-- Button -->
                                <div style="text-align:center; margin:24px 0 8px;">
                                <a 
                                    href="https://sport-zone.example.com" 
                                    style="
                                    display:inline-block;
                                    padding:12px 28px;
                                    background:linear-gradient(135deg,#2563eb,#16a34a);
                                    color:#ffffff;
                                    text-decoration:none;
                                    border-radius:999px;
                                    font-size:14px;
                                    font-weight:bold;
                                    "
                                >
                                    Rezervo sallën e lojës
                                </a>
                                </div>

                                <p style="margin:0 0 8px; font-size:12px; color:#9ca3af; text-align:center;">
                                Nëse butoni nuk funksionon, vizito: 
                                <span style="color:#2563eb;">https://sport-zone.example.com</span>
                                </p>
                            </td>
                            </tr>

                            <!-- Footer -->
                            <tr>
                            <td style="padding:16px 24px 24px; border-top:1px solid #e5e7eb;">
                                <p style="margin:0 0 4px; font-size:12px; color:#9ca3af;">
                                Sport Zone &mdash; Sallat e lojës gjithmonë në dispozicion.
                                </p>
                                <p style="margin:0; font-size:11px; color:#9ca3af;">
                                Nëse nuk e ke krijuar ti këtë llogari, mund ta injorosh këtë email.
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
    });

    console.log("Welcome email sent:", info.messageId);
  } catch (error) {
    console.log(error, "error");
    throw error;
  }
};

export const sendBookingConfirmationEmail = async (
  toEmail,
  userName,
  bookingDetails
) => {
  try {
    const formatDate = (date) => {
      return new Date(date).toLocaleString("sq-AL", {
        year: "numeric",
        month: "long",
        day: "numeric",
        hour: "2-digit",
        minute: "2-digit",
      });
    };

    const startTime = formatDate(bookingDetails.startTime);
    const endTime = formatDate(bookingDetails.endTime);
    const hours = (
      (new Date(bookingDetails.endTime) - new Date(bookingDetails.startTime)) /
      (1000 * 60 * 60)
    ).toFixed(1);

    const info = await transporter.sendMail({
      from: `"Sport Zone" <${process.env.EMAIL}>`,
      to: toEmail,
      subject: "Rezervimi juaj u konfirmua - Sport Zone",
      html: `
                <!DOCTYPE html>
                <html lang="sq">
                <head>
                    <meta charset="UTF-8" />
                    <meta name="viewport" content="width=device-width, initial-scale=1.0" />
                    <title>Rezervimi u konfirmua</title>
                </head>
                <body style="margin:0; padding:0; background-color:#f3f4f6; font-family:Arial, Helvetica, sans-serif;">
                    <table role="presentation" width="100%" cellpadding="0" cellspacing="0" style="background-color:#f3f4f6; padding:20px 0;">
                    <tr>
                        <td align="center">
                        <table role="presentation" width="100%" cellpadding="0" cellspacing="0" style="max-width:600px; background:#ffffff; border-radius:12px; overflow:hidden; box-shadow:0 10px 30px rgba(0,0,0,0.06);">
                            
                            <!-- Header -->
                            <tr>
                            <td align="center" style="background:linear-gradient(135deg,#2563eb,#16a34a); padding:24px 16px;">
                                <h1 style="margin:0; font-size:26px; color:#ffffff; letter-spacing:1px;">
                                Sport Zone
                                </h1>
                                <p style="margin:8px 0 0; color:#e5e7eb; font-size:14px;">
                                Rezervo sallat e lojës shpejt dhe lehtë
                                </p>
                            </td>
                            </tr>

                            <!-- Body -->
                            <tr>
                            <td style="padding:24px 24px 16px;">
                                <h2 style="margin:0 0 12px; font-size:20px; color:#111827;">
                                Rezervimi juaj u konfirmua! ✅
                                </h2>
                                <p style="margin:0 0 16px; font-size:14px; color:#4b5563; line-height:1.6;">
                                Përshendetje <strong>${userName}</strong>,
                                </p>
                                <p style="margin:0 0 16px; font-size:14px; color:#4b5563; line-height:1.6;">
                                Rezervimi juaj për sallën e lojës u konfirmua me sukses. Detajet e rezervimit tuaj:
                                </p>

                                <!-- Booking Details Box -->
                                <div style="background:#f9fafb; border-left:4px solid #2563eb; padding:16px; margin:16px 0; border-radius:8px;">
                                    <p style="margin:0 0 8px; font-size:14px; color:#111827;"><strong>Salla:</strong> ${bookingDetails.fieldName}</p>
                                    <p style="margin:0 0 8px; font-size:14px; color:#111827;"><strong>Sporti:</strong> ${bookingDetails.sport}</p>
                                    <p style="margin:0 0 8px; font-size:14px; color:#111827;"><strong>Data dhe ora fillimit:</strong> ${startTime}</p>
                                    <p style="margin:0 0 8px; font-size:14px; color:#111827;"><strong>Data dhe ora mbarimit:</strong> ${endTime}</p>
                                    <p style="margin:0 0 8px; font-size:14px; color:#111827;"><strong>Kohëzgjatja:</strong> ${hours} orë</p>
                                    <p style="margin:0 0 8px; font-size:14px; color:#111827;"><strong>Çmimi për orë:</strong> ${bookingDetails.pricePerHour}€</p>
                                    <p style="margin:0; font-size:16px; color:#111827;"><strong>Çmimi total:</strong> <span style="color:#16a34a; font-weight:bold;">${bookingDetails.totalPrice}€</span></p>
                                </div>

                                <p style="margin:16px 0 8px; font-size:14px; color:#4b5563; line-height:1.6;">
                                Statusi i rezervimit tuaj është <strong>pending</strong>. Ju lutemi prisni konfirmimin e pagesës.
                                </p>
                            </td>
                            </tr>

                            <!-- Footer -->
                            <tr>
                            <td style="padding:16px 24px 24px; border-top:1px solid #e5e7eb;">
                                <p style="margin:0 0 4px; font-size:12px; color:#9ca3af;">
                                Sport Zone &mdash; Sallat e lojës gjithmonë në dispozicion.
                                </p>
                                <p style="margin:0; font-size:11px; color:#9ca3af;">
                                Nëse keni pyetje, na kontaktoni në këtë email.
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
    });

    console.log("Booking confirmation email sent:", info.messageId);
  } catch (error) {
    console.log(error, "error");
    throw error;
  }
};

export const sendBookingPaidEmail = async (
  toEmail,
  userName,
  bookingDetails
) => {
  try {
    const formatDate = (date) => {
      return new Date(date).toLocaleString("sq-AL", {
        year: "numeric",
        month: "long",
        day: "numeric",
        hour: "2-digit",
        minute: "2-digit",
      });
    };

    const startTime = formatDate(bookingDetails.startTime);
    const endTime = formatDate(bookingDetails.endTime);
    const hours = (
      (new Date(bookingDetails.endTime) - new Date(bookingDetails.startTime)) /
      (1000 * 60 * 60)
    ).toFixed(1);

    const info = await transporter.sendMail({
      from: `"Sport Zone" <${process.env.EMAIL}>`,
      to: toEmail,
      subject: "Pagesa u konfirmua - Sport Zone",
      html: `
                <!DOCTYPE html>
                <html lang="sq">
                <head>
                    <meta charset="UTF-8" />
                    <meta name="viewport" content="width=device-width, initial-scale=1.0" />
                    <title>Pagesa u konfirmua</title>
                </head>
                <body style="margin:0; padding:0; background-color:#f3f4f6; font-family:Arial, Helvetica, sans-serif;">
                    <table role="presentation" width="100%" cellpadding="0" cellspacing="0" style="background-color:#f3f4f6; padding:20px 0;">
                    <tr>
                        <td align="center">
                        <table role="presentation" width="100%" cellpadding="0" cellspacing="0" style="max-width:600px; background:#ffffff; border-radius:12px; overflow:hidden; box-shadow:0 10px 30px rgba(0,0,0,0.06);">
                            
                            <!-- Header -->
                            <tr>
                            <td align="center" style="background:linear-gradient(135deg,#16a34a,#2563eb); padding:24px 16px;">
                                <h1 style="margin:0; font-size:26px; color:#ffffff; letter-spacing:1px;">
                                Sport Zone
                                </h1>
                                <p style="margin:8px 0 0; color:#e5e7eb; font-size:14px;">
                                Rezervo sallat e lojës shpejt dhe lehtë
                                </p>
                            </td>
                            </tr>

                            <!-- Body -->
                            <tr>
                            <td style="padding:24px 24px 16px;">
                                <h2 style="margin:0 0 12px; font-size:20px; color:#111827;">
                                Pagesa u konfirmua! 💳✅
                                </h2>
                                <p style="margin:0 0 16px; font-size:14px; color:#4b5563; line-height:1.6;">
                                Përshendetje <strong>${userName}</strong>,
                                </p>
                                <p style="margin:0 0 16px; font-size:14px; color:#4b5563; line-height:1.6;">
                                Pagesa për rezervimin tuaj u konfirmua me sukses! Rezervimi juaj është tani <strong style="color:#16a34a;">aktive</strong>.
                                </p>

                                <!-- Booking Details Box -->
                                <div style="background:#f0fdf4; border-left:4px solid #16a34a; padding:16px; margin:16px 0; border-radius:8px;">
                                    <p style="margin:0 0 8px; font-size:14px; color:#111827;"><strong>Salla:</strong> ${bookingDetails.fieldName}</p>
                                    <p style="margin:0 0 8px; font-size:14px; color:#111827;"><strong>Sporti:</strong> ${bookingDetails.sport}</p>
                                    <p style="margin:0 0 8px; font-size:14px; color:#111827;"><strong>Data dhe ora fillimit:</strong> ${startTime}</p>
                                    <p style="margin:0 0 8px; font-size:14px; color:#111827;"><strong>Data dhe ora mbarimit:</strong> ${endTime}</p>
                                    <p style="margin:0 0 8px; font-size:14px; color:#111827;"><strong>Kohëzgjatja:</strong> ${hours} orë</p>
                                    <p style="margin:0; font-size:16px; color:#111827;"><strong>Shuma e paguar:</strong> <span style="color:#16a34a; font-weight:bold;">${bookingDetails.totalPrice}€</span></p>
                                </div>

                                <p style="margin:16px 0 8px; font-size:14px; color:#4b5563; line-height:1.6;">
                                Ju lutemi shfaquni në kohën e rezervuar. Shpresojmë të keni një lojë të këndshme!
                                </p>
                            </td>
                            </tr>

                            <!-- Footer -->
                            <tr>
                            <td style="padding:16px 24px 24px; border-top:1px solid #e5e7eb;">
                                <p style="margin:0 0 4px; font-size:12px; color:#9ca3af;">
                                Sport Zone &mdash; Sallat e lojës gjithmonë në dispozicion.
                                </p>
                                <p style="margin:0; font-size:11px; color:#9ca3af;">
                                Nëse keni pyetje, na kontaktoni në këtë email.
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
    });

    console.log("Booking paid email sent:", info.messageId);
  } catch (error) {
    console.log(error, "error");
    throw error;
  }
};
