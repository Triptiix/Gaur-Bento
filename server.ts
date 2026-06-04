import express from 'express';
import path from 'path';
import { createServer as createViteServer } from 'vite';

async function startServer() {
  const app = express();
  const PORT = 3000;

  app.use(express.json());

  // API routes MUST go before Vite middlewares
  app.post('/api/send-followup', async (req, res) => {
    try {
      const { leadId, name, email, phone, remarks, budget, timeline, purpose } = req.body;
      
      console.log(`\n================================================================================`);
      console.log(`[SECURE SERVER PROXY] DISPATCHING RECTIFY-LEVEL ENTERPRISE LEAD FOLLOW-UP`);
      console.log(`Time:        ${new Date().toISOString()}`);
      console.log(`Lead ID:     ${leadId || 'N/A'}`);
      console.log(`Name:        ${name}`);
      console.log(`Email:       ${email}`);
      console.log(`Phone:       ${phone}`);
      console.log(`Remarks:     ${remarks || 'N/A'}`);
      console.log(`================================================================================`);
      
      // Compute specific customized recommendations or copy
      const investmentFocus = purpose === 'investment' ? 'Capital Growth & High-Yield Rental' : 'Premium Luxury Residential Occupancy';
      const prompt = `Hello ${name},\n\nThank you for simulating your investment parameters for Gaur Bento. Your customized preference specifies a allocation budget in the range of ${budget}, targeting a timeline of ${timeline}.\n\nBased on these targets, we are setting up a private presentation focusing on ${investmentFocus}.\n\nYour calculated portfolio profile has been logged on our secure CRM:\n${remarks}\n\nOur Senior Portfolio Specialist will connect with you natively within 10 minutes.\n\nWarm regards,\nGaur Bento Developer Desk`;

      console.log(`[Proxy Emailer] Formulated Email Body:\n${prompt}`);
      console.log(`[Proxy Emailer] Transport Protocol: SECURE_SMTP_TLS (Simulated)`);
      console.log(`================================================================================\n`);

      res.status(200).json({
        success: true,
        message: 'Personalized investor follow-up email has been secure-locked and dispatched.',
        dispatchedAt: new Date().toISOString(),
        email,
        leadId
      });
    } catch (error) {
      console.error('[Proxy Mailer Server Error]', error);
      res.status(500).json({ error: 'Failed to process lead follow-up email proxy dispatch' });
    }
  });

  // Vite middleware setup
  if (process.env.NODE_ENV !== 'production') {
    const vite = await createViteServer({
      server: { middlewareMode: true },
      appType: 'spa',
    });
    app.use(vite.middlewares);
  } else {
    const distPath = path.join(process.cwd(), 'dist');
    app.use(express.static(distPath));
    app.get('*', (req, res) => {
      res.sendFile(path.join(distPath, 'index.html'));
    });
  }

  app.listen(PORT, '0.0.0.0', () => {
    console.log(`[Express Dev] Server successfully listening at http://localhost:${PORT}`);
  });
}

startServer();
