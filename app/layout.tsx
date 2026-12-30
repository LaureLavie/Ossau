import '@fontsource/comfortaa/500.css';
import '@fontsource/comfortaa/700.css';
import '@fontsource/nunito/500.css';
import '@fontsource/nunito/700.css';
import '@fontsource/opendyslexic/400.css';
import '@fontsource/opendyslexic/700.css';
import './globals.css';
import type { Metadata, Viewport } from 'next';
import { AppProvider } from '@/components/AppProvider';

export const metadata: Metadata = {
  title: 'Ossau & Savoirs',
  description: 'Jeux éducatifs du CP au CM2, au cœur des Pyrénées.',
};

export const viewport: Viewport = { themeColor: '#faf6ec' };

export default function RootLayout({ children }: { children: React.ReactNode }) {
  return (
    <html lang="fr">
      <body className="min-h-dvh antialiased">
        <AppProvider>{children}</AppProvider>
      </body>
    </html>
  );
}
