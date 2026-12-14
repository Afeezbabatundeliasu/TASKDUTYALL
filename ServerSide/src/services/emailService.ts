import axios from 'axios';

export const sendEmail = async (to: string, subject: string, html: string) => {
  const BREVO_API_KEY = process.env.BREVO_API_KEY;
  const EMAIL_FROM = process.env.EMAIL_FROM || 'afeezliasuu@gmail.com';

  console.log('BREVO_API_KEY loaded?', BREVO_API_KEY ? 'YES' : 'NO (undefined)');

  try {
    const response = await axios.post(
      'https://api.brevo.com/v3/smtp/email',
      {
        sender: { email: EMAIL_FROM },
        to: [{ email: to }],
        subject,
        htmlContent: html,
      },
      {
        headers: {
          'api-key': BREVO_API_KEY as string,
          'Content-Type': 'application/json',
          'Accept': 'application/json',
        },
      }
    );
    return response.data;
  } catch (error) {
    console.error('Brevo email error:', error);
    throw error;
  }
};