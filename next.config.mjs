/** @type {import('next').NextConfig} */
const nextConfig = {
  // Ces paquets doivent rester executes cote Node et non dans le bundle client.
  serverExternalPackages: ["sequelize", "sqlite3"],
};

export default nextConfig;
