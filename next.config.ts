import type { NextConfig } from "next";
import { validateDealerWebsite } from '@dealerzone/libs/build-checks';

validateDealerWebsite();

const nextConfig: NextConfig = {
  allowedDevOrigins: ['localhost'],
  images: {
    unoptimized: true,
  },
};

export default nextConfig;
