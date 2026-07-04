import * as React from 'react';

interface BaseEmailProps {
  children: React.ReactNode;
  title?: string;
  preview?: string;
}

export const BaseEmail = ({ children, title, preview }: BaseEmailProps) => {
  return (
    <html>
      <head>
        <meta charSet="utf-8" />
        <meta name="viewport" content="width=device-width, initial-scale=1.0" />
        <title>{title || 'ITMASTER-AFRICA'}</title>
        <style>
          {`
            body {
              font-family: 'Inter', -apple-system, BlinkMacSystemFont, 'Segoe UI', Roboto, Helvetica, Arial, sans-serif;
              background-color: #f6f9fc;
              margin: 0;
              padding: 0;
            }
            .container {
              max-width: 600px;
              margin: 0 auto;
              padding: 20px;
            }
            .content {
              background-color: #ffffff;
              border-radius: 8px;
              padding: 40px;
              box-shadow: 0 2px 4px rgba(0, 0, 0, 0.1);
            }
            .header {
              text-align: center;
              margin-bottom: 30px;
            }
            .header h1 {
              font-size: 24px;
              font-weight: 700;
              margin: 0;
              background: linear-gradient(135deg, #6C63FF 0%, #00D4FF 100%);
              -webkit-background-clip: text;
              -webkit-text-fill-color: transparent;
            }
            .footer {
              text-align: center;
              margin-top: 30px;
              color: #8898aa;
              font-size: 12px;
            }
            .button {
              display: inline-block;
              background: linear-gradient(135deg, #6C63FF 0%, #00D4FF 100%);
              color: #ffffff !important;
              padding: 12px 30px;
              border-radius: 6px;
              text-decoration: none;
              font-weight: 600;
              margin: 10px 0;
            }
          `}
        </style>
      </head>
      <body>
        <div className="container">
          <div className="content">
            <div className="header">
              <h1>ITMASTER AFRICA</h1>
            </div>
            {children}
            <div className="footer">
              <p>© {new Date().getFullYear()} ITMASTER-AFRICA. Tous droits réservés.</p>
              <p>
                Dakar, Sénégal<br />
                <a href="mailto:contact@itmaster-africa.com" style={{ color: '#6C63FF' }}>
                  contact@itmaster-africa.com
                </a>
              </p>
            </div>
          </div>
        </div>
      </body>
    </html>
  );
};
