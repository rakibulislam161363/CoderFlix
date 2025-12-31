/** @type {import('next').NextConfig} */
const nextConfig = {
  /* config options here */
  images: {
    remotePatterns: [
      {
        protocol: 'https',
        hostname: 'i.ytimg.com', // ইউটিউব থাম্বনেইলের জন্য
        pathname: '/**',
      },
      {
        protocol: 'https',
        hostname: 'yt3.ggpht.com', // ইউটিউব প্রোফাইল পিকচারের জন্য
        pathname: '/**',
      },
      {
        protocol: 'http', // আপনার এররে http আছে, তাই এটিও যুক্ত করা হলো
        hostname: 'googleusercontent.com',
        pathname: '/**',
      },
      {
        protocol: 'https',
        hostname: 'googleusercontent.com',
        pathname: '/**',
      },
      {
        protocol: 'https',
        hostname: 'i.ytimg.com',
      },
    ],
  },
};



export default nextConfig;
