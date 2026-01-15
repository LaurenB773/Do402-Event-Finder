/** @type {import('next').NextConfig} */
const nextConfig = {
  images: {
    domains: [
      'img.evbuc.com',
      's1.ticketm.net',
      'lh3.googleusercontent.com',
      'images.unsplash.com',
    ],
    remotePatterns: [
      {
        protocol: 'https',
        hostname: 'images.unsplash.com',
        pathname: '/**',
      },
      {
        protocol: 'https',
        hostname: 'img.evbuc.com',
        pathname: '/**',
      },
      {
        protocol: 'https',
        hostname: 's1.ticketm.net',
        pathname: '/**',
      },
    ],
  },
}

module.exports = nextConfig
