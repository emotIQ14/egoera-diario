/** @type {import('next').NextConfig} */
const nextConfig = {
  reactStrictMode: true,
  images: { remotePatterns: [{ protocol: 'https', hostname: 'egoera.es' }] },
  async redirects() {
    return [
      { source: '/pro', destination: '/', permanent: true },
      { source: '/pro/:path*', destination: '/', permanent: true },
      { source: '/conversa', destination: '/diario', permanent: false },
      { source: '/conversa/:path*', destination: '/diario', permanent: false },
      // /v2 era un prototipo público e indexable: se cierra.
      { source: '/v2', destination: '/', permanent: true },
      { source: '/v2/:path*', destination: '/', permanent: true },
      // /bienvenida (8 pantallas, cifra sin fuente) sale del camino.
      // Temporal (307) a propósito: deja abierta una pantalla de llegada nueva.
      { source: '/bienvenida', destination: '/', permanent: false },
    ];
  },
};
export default nextConfig;
