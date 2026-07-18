import type { NextConfig } from "next";

const nextConfig: NextConfig = {
  // Next.js bloquea por defecto las peticiones a sus archivos internos
  // (/_next/*) cuando entras desde una IP distinta a localhost — esto es
  // lo que impedía que cargara el JS al abrir el sitio desde el celular
  // usando la IP de tu PC en la red local.
  //
  // TIENES QUE REEMPLAZAR "192.168.1.5" por tu IP real. Para saber cuál es:
  //   - Más fácil: mira la terminal donde corriste "npm run dev", Next.js
  //     la muestra como "Network: http://<tu-ip>:3000"
  //   - Windows: cmd -> ipconfig (busca "Dirección IPv4")
  //   - Mac/Linux: terminal -> ifconfig (o "ip addr" en Linux)
  //
  // Nota: no admite rangos tipo 192.168.1.0/24, tiene que ser la IP exacta.
  allowedDevOrigins: ["192.168.1.10"],
};

export default nextConfig;
