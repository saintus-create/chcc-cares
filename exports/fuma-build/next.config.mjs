import { createMDX } from 'fumadocs-mdx/next';
const withMDX = createMDX();
const nextConfig = { output:'export', basePath:'/USWDS-Astroship', images:{unoptimized:true}, trailingSlash:true };
export default withMDX(nextConfig);
