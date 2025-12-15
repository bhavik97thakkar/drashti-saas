
import express from 'express';
import cors from 'cors';
import nodemailer from 'nodemailer';

const app = express();
app.use(cors());
app.use(express.json());

// --- SMTP CONFIGURATION ---
// TODO: Enter your actual email details here.
const SMTP_CONFIG = {
    // Examples: 'smtp.gmail.com', 'smtp.office365.com', or your hosting smtp
    host: "smtp.gmail.com", 
    port: 587,
    secure: false, // true for port 465, false for other ports
    auth: {
        user: "bhavikt97.8@gmail.com",
        // Important: For Gmail, you MUST use an 'App Password', not your login password.
        // Go to Google Account -> Security -> 2-Step Verification -> App Passwords
        pass: "hoco xipf abrm aauu"
    }
};

// Create the transporter
const transporter = nodemailer.createTransport(SMTP_CONFIG);

// Verify connection configuration
transporter.verify(function (error, success) {
    if (error) {
        console.error("❌ SMTP Connection Error:", error);
    } else {
        console.log("✅ Server is ready to take our messages");
    }
});

app.post('/api/send-email', async (req, res) => {
    // Destructure the enriched payload sent from cms.ts
    const { lead, fullProperty, agent, propertyUrl } = req.body;

    if (!lead) {
        return res.status(400).json({ error: "No lead data provided" });
    }

    console.log(`📩 Receiving lead: ${lead.client.name} for ${lead.property?.title || 'General Inquiry'}`);

    try {
        // --- 1. ADMIN EMAIL (Comprehensive CSV-style Details) ---
        await transporter.sendMail({
            from: `"Drashti Admin Bot" <${SMTP_CONFIG.auth.user}>`, 
            to: SMTP_CONFIG.auth.user, // Send to Admin
            replyTo: lead.client.email, // Hitting 'Reply' in inbox replies to client
            subject: `🔔 New Lead: ${lead.client.name} - ${lead.property?.title || 'General Inquiry'}`,
            html: `
                <!DOCTYPE html>
                <html>
                <head>
                    <meta charset="utf-8">
                    <style>
                        body { font-family: 'Helvetica Neue', Helvetica, Arial, sans-serif; background-color: #f1f5f9; margin: 0; padding: 0; -webkit-font-smoothing: antialiased; }
                        .container { max-width: 650px; margin: 20px auto; background-color: #ffffff; border-radius: 8px; overflow: hidden; box-shadow: 0 4px 12px rgba(0,0,0,0.1); }
                        .header { background-color: #1e3a8a; padding: 25px; text-align: center; border-bottom: 4px solid #d97706; }
                        .header h1 { color: #ffffff; margin: 0; font-size: 22px; letter-spacing: 0.5px; }
                        .header p { color: #bfdbfe; margin: 5px 0 0; font-size: 13px; }
                        
                        .grid-row { display: flex; border-bottom: 1px solid #e2e8f0; background-color: #f8fafc; }
                        .grid-col { flex: 1; padding: 12px; text-align: center; border-right: 1px solid #e2e8f0; }
                        .grid-col:last-child { border-right: none; }
                        .grid-label { font-size: 10px; text-transform: uppercase; color: #64748b; font-weight: bold; margin-bottom: 4px; letter-spacing: 0.5px; }
                        .grid-value { font-size: 14px; color: #0f172a; font-weight: 600; }
                        
                        .section { padding: 25px; border-bottom: 1px solid #f1f5f9; }
                        .section-title { color: #1e3a8a; font-size: 14px; font-weight: bold; text-transform: uppercase; margin: 0 0 15px; padding-bottom: 8px; border-bottom: 2px solid #f1f5f9; letter-spacing: 1px; }
                        
                        .info-table { width: 100%; border-collapse: collapse; }
                        .info-table td { padding: 6px 0; vertical-align: top; font-size: 14px; }
                        .label-cell { color: #64748b; width: 140px; font-weight: 500; }
                        .value-cell { color: #334155; font-weight: 600; }
                        
                        .message-box { background-color: #fff7ed; border-left: 4px solid #d97706; padding: 15px; color: #334155; font-style: italic; font-size: 14px; line-height: 1.5; border-radius: 0 4px 4px 0; }
                        
                        .btn { display: inline-block; background-color: #1e3a8a; color: #ffffff; padding: 10px 20px; text-decoration: none; border-radius: 6px; font-weight: bold; font-size: 14px; margin-top: 15px; }
                        
                        .footer { background-color: #f8fafc; padding: 20px; text-align: center; color: #94a3b8; font-size: 12px; border-top: 1px solid #e2e8f0; }
                        
                        /* Status Badge */
                        .badge { padding: 3px 8px; border-radius: 12px; font-size: 11px; font-weight: bold; text-transform: uppercase; }
                        .badge-new { background-color: #dcfce7; color: #166534; }
                    </style>
                </head>
                <body>
                    <div class="container">
                        <!-- Header -->
                        <div class="header">
                            <h1>New Lead Received</h1>
                            <p>Drashti Real Estate Admin Notification</p>
                        </div>

                        <!-- Top Metadata Bar -->
                        <table width="100%" cellspacing="0" cellpadding="0" style="background-color: #f8fafc; border-bottom: 1px solid #e2e8f0;">
                            <tr>
                                <td width="33%" style="padding: 15px; text-align: center; border-right: 1px solid #e2e8f0;">
                                    <div class="grid-label">Lead ID</div>
                                    <div class="grid-value" style="font-family: monospace;">#${lead.id.slice(-6)}</div>
                                </td>
                                <td width="33%" style="padding: 15px; text-align: center; border-right: 1px solid #e2e8f0;">
                                    <div class="grid-label">Date & Time</div>
                                    <div class="grid-value">${new Date(lead.date).toLocaleDateString()} ${new Date(lead.date).toLocaleTimeString([], {hour: '2-digit', minute:'2-digit'})}</div>
                                </td>
                                <td width="33%" style="padding: 15px; text-align: center;">
                                    <div class="grid-label">Status</div>
                                    <div class="grid-value"><span class="badge badge-new">${lead.status}</span></div>
                                </td>
                            </tr>
                        </table>

                        <!-- Client Details -->
                        <div class="section">
                            <h3 class="section-title">👤 Client Details</h3>
                            <table class="info-table">
                                <tr><td class="label-cell">Full Name:</td><td class="value-cell">${lead.client.name}</td></tr>
                                <tr><td class="label-cell">Phone Number:</td><td class="value-cell"><a href="tel:${lead.client.phone}" style="color: #1e3a8a; text-decoration: none;">${lead.client.phone}</a></td></tr>
                                <tr><td class="label-cell">Email Address:</td><td class="value-cell"><a href="mailto:${lead.client.email}" style="color: #1e3a8a; text-decoration: none;">${lead.client.email}</a></td></tr>
                            </table>
                        </div>

                        <!-- Property Details -->
                        <div class="section">
                            <h3 class="section-title">🏠 Property Interest</h3>
                            ${fullProperty ? `
                                <table class="info-table">
                                    <tr><td class="label-cell">Property Title:</td><td class="value-cell">${fullProperty.title}</td></tr>
                                    <tr><td class="label-cell">Location:</td><td class="value-cell">${fullProperty.location}, ${fullProperty.city}</td></tr>
                                    <tr><td class="label-cell">Property Type:</td><td class="value-cell">${fullProperty.type}</td></tr>
                                    <tr><td class="label-cell">Listing Status:</td><td class="value-cell">${fullProperty.status}</td></tr>
                                    <tr><td class="label-cell">Price:</td><td class="value-cell" style="color: #15803d;">₹ ${fullProperty.price} ${fullProperty.priceUnit}</td></tr>
                                    <tr><td class="label-cell">Internal ID:</td><td class="value-cell" style="font-family: monospace; color: #64748b;">${fullProperty.id}</td></tr>
                                </table>
                                ${propertyUrl ? `
                                <div style="margin-top: 15px;">
                                    <a href="${propertyUrl}" class="btn">View Property Listing &rarr;</a>
                                </div>` : ''}
                            ` : `
                                <div style="background-color: #f1f5f9; padding: 15px; border-radius: 6px; color: #64748b; text-align: center;">
                                    General Inquiry (No specific property selected)
                                </div>
                            `}
                        </div>

                        <!-- Agent Details (If Applicable) -->
                        ${agent ? `
                        <div class="section">
                            <h3 class="section-title">🤵 Assigned Agent</h3>
                            <table class="info-table">
                                <tr><td class="label-cell">Agent Name:</td><td class="value-cell">${agent.name}</td></tr>
                                <tr><td class="label-cell">Role:</td><td class="value-cell">${agent.role}</td></tr>
                                <tr><td class="label-cell">Contact:</td><td class="value-cell">${agent.phone} / ${agent.email}</td></tr>
                            </table>
                        </div>
                        ` : ''}

                        <!-- Message -->
                        <div class="section">
                            <h3 class="section-title">💬 Message</h3>
                            <div class="message-box">
                                "${lead.message || 'No additional message provided by the client.'}"
                            </div>
                        </div>

                        <!-- Footer -->
                        <div class="footer">
                            <p>This email was automatically generated by the Drashti Real Estate Website.</p>
                            <p style="margin-top: 5px;">&copy; ${new Date().getFullYear()} Drashti Real Estate</p>
                        </div>
                    </div>
                </body>
                </html>
            `
        });

        // --- 2. CLIENT EMAIL (Confirmation) ---
        await transporter.sendMail({
            from: `"Drashti Real Estate" <${SMTP_CONFIG.auth.user}>`,
            to: lead.client.email,
            subject: `We Received Your Inquiry - ${lead.property?.title || 'Drashti Real Estate'}`,
            html: `
                <!DOCTYPE html>
                <html>
                <body style="font-family: Arial, sans-serif; line-height: 1.6; color: #333; margin: 0; padding: 0;">
                    <div style="max-width: 600px; margin: 20px auto; border: 1px solid #eee; border-radius: 8px; padding: 20px;">
                        
                        <div style="text-align: center; margin-bottom: 30px;">
                            <h2 style="color: #1e3a8a; margin-bottom: 5px;">Thank You, ${lead.client.name}!</h2>
                            <p style="color: #666; margin-top: 0;">We have successfully received your inquiry.</p>
                        </div>

                        <p>We appreciate you reaching out to <strong>Drashti Real Estate</strong> regarding:</p>
                        
                        <div style="background-color: #f8f9fa; padding: 15px; border-left: 4px solid #1e3a8a; margin: 20px 0;">
                            <strong>${lead.property?.title || 'Real Estate Services'}</strong><br/>
                            ${lead.property ? `<span style="color: #666; font-size: 14px;">${lead.property.location}</span>` : ''}
                        </div>

                        <p>One of our senior property consultants will review your requirements and contact you at <strong>${lead.client.phone}</strong> shortly to discuss the next steps.</p>

                        <p style="margin-top: 30px;">
                            <strong>Have questions right now?</strong><br/>
                            Call us directly: <a href="tel:+919820012345" style="color: #1e3a8a; font-weight: bold;">+91 98200 12345</a>
                        </p>

                        <div style="margin-top: 40px; padding-top: 20px; border-top: 1px solid #eee; font-size: 13px; color: #999; text-align: center;">
                            <p>Drashti Real Estate • 205, Satra Plaza, Palm Beach Road, Vashi, Navi Mumbai</p>
                            <p><a href="${propertyUrl || '#'}" style="color: #999;">Visit Website</a></p>
                        </div>
                    </div>
                </body>
                </html>
            `
        });

        console.log(`✅ Emails sent successfully for Lead ${lead.id}`);
        res.json({ success: true });

    } catch (error) {
        console.error("❌ Error sending email:", error);
        res.status(500).json({ error: "Failed to send email", details: error.message });
    }
});

const PORT = 3001;
app.listen(PORT, () => {
    console.log(`🚀 Email Server running on http://localhost:${PORT}`);
});
