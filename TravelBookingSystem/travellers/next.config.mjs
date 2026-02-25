/** @type {import('next').NextConfig} */
const nextConfig = {
  experimental: {
    serverActions: {
      allowedOrigins: [
        // Allow localhost for local development
        'localhost:3000',
        'localhost:*',
        '127.0.0.1:3000',
        '127.0.0.1:*',
        // Allow all dev tunnels (important for VS Code tunnels, ngrok, etc.)
        '*.devtunnels.ms',
        // Add your specific dev tunnel here (optional, if you know the exact URL)
        // '4zwrjmr2-3000.asse.devtunnels.ms',
      ],
      allowedForwardedHosts: [
        'localhost:3000',
        'localhost',
        '127.0.0.1',
        // Dev tunnel forward hosts
        '*.devtunnels.ms',
        // ngrok format (if using ngrok instead)
        // '*.ngrok.io',
        // '*.ngrok-free.app',
      ],
    },
  },
};

export default nextConfig;