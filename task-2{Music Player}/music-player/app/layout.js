import './globals.css';
import { AudioProvider } from '@/context/AudioContext';
import { UserProvider } from '@/context/UserContext';
import Sidebar from '@/app/components/Sidebar';
import MiniPlayer from '@/app/components/MiniPlayer';

export const metadata = {
  title: 'Music Player',
  description: 'Stream your favorite music',
};

export default function RootLayout({ children }) {
  return (
    <html lang="en">
      <body className="bg-black text-white">
        <UserProvider>
          <AudioProvider>
            <div className="flex h-screen overflow-hidden">
              {/* Sidebar */}
              <Sidebar />
              
              {/* Main Content - Add padding for mobile menu */}
              <main className="flex-1 overflow-y-auto pb-24 pt-16 lg:pt-0">
                {children}
              </main>
            </div>
            
            {/* Mini Player - Always visible at bottom */}
            <MiniPlayer />
          </AudioProvider>
        </UserProvider>
      </body>
    </html>
  );
}