import './globals.css';
import { Cormorant_Garamond, Plus_Jakarta_Sans } from 'next/font/google';
import { CartProvider } from '@/context/CartContext';
import { PushPrompt } from '@/components/storefront/PushPrompt';

const cormorant = Cormorant_Garamond({
  subsets: ['latin'],
  weight: ['300', '400', '500', '600'],
  variable: '--font-serif',
});

const jakarta = Plus_Jakarta_Sans({
  subsets: ['latin'],
  weight: ['400', '500', '600'],
  variable: '--font-sans',
});

export const metadata = {
  title: 'Pakshi | Fine Artificial Jewellery',
  description: 'Handcrafted luxury artificial jewellery for every occasion in India.',
};

export default function RootLayout({ children }) {
  return (
    <html lang="en" className={`${cormorant.variable} ${jakarta.variable}`}>
      <body className="min-h-screen antialiased font-sans selection:bg-[#c9a96e]/30">
        <CartProvider>
          {children}
          <PushPrompt />
        </CartProvider>
      </body>
    </html>
  );
}
