import axios, { AxiosError } from 'axios';

// Plain-English reason for Brevo's common errors, printed in the server terminal / Vercel logs
const explain = (status: number | undefined, brevoMessage: string): string => {
  if (status === 401 && /ip/i.test(brevoMessage))
    return 'Brevo blocked this IP address. Brevo → Settings → Security → Authorised IPs: add your IP, or turn off IP blocking (needed for Vercel).';
  if (status === 401)
    return 'Brevo rejected the API key. Use an API v3 key (starts with "xkeysib-"), not an SMTP key ("xsmtpsib-"). Check BREVO_API_KEY in .env.';
  if (status === 400 && /sender/i.test(brevoMessage))
    return 'EMAIL_FROM is not a verified sender in Brevo. Brevo → Senders, Domains & Dedicated IPs → add and verify it.';
  return 'See the Brevo message above.';
};

export const sendEmail = async (to: string, subject: string, html: string) => {
  const BREVO_API_KEY = process.env.BREVO_API_KEY?.trim();
  const EMAIL_FROM = process.env.EMAIL_FROM?.trim() || 'afeezliasuu@gmail.com';

  if (!BREVO_API_KEY) {
    console.error('❌ Email not sent: BREVO_API_KEY is missing from .env');
    throw new Error('Email service is not configured');
  }

  try {
    const response = await axios.post(
      'https://api.brevo.com/v3/smtp/email',
      {
        sender: { email: EMAIL_FROM, name: 'TaskDuty' },
        to: [{ email: to }],
        subject,
        htmlContent: html,
      },
      {
        headers: {
          'api-key': BREVO_API_KEY,
          'Content-Type': 'application/json',
          Accept: 'application/json',
        },
        timeout: 10000,
      }
    );
    return response.data;
  } catch (error) {
    const err = error as AxiosError<{ message?: string; code?: string }>;
    const status = err.response?.status;
    const brevoMessage = err.response?.data?.message ?? err.message;
    console.error(`❌ Brevo email error (${status ?? 'no response'}): ${brevoMessage}`);
    console.error(`   → ${explain(status, brevoMessage)}`);
    throw new Error('Email could not be sent');
  }
};
