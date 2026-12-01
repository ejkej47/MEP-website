/** @type {import('next').NextConfig} */
const nextConfig = {
  images: {
    // Optimizovane slike se čuvaju u kešu 31 dan (podrazumevano je samo 60 s).
    minimumCacheTTL: 2678400,
    formats: ['image/webp'],
    // Manje širina = manje varijanti po slici.
    deviceSizes: [640, 828, 1200, 1920],
    imageSizes: [64, 128, 256],
  },
};

module.exports = nextConfig;
