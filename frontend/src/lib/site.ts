// Datos del sitio. Los marcados "por confirmar" los entrega el refugio antes de publicar.
export const site = {
  name: "Huellas con Hogar",
  shelter: "Refugio Animal Patitas Seguras",
  address: "Por confirmar con el refugio",
  phone: "Por confirmar con el refugio",
  email: "Por confirmar con el refugio",
  hours: "Por confirmar con el refugio",
} as const;

export const navLinks = [
  { href: "/animales", label: "El álbum" },
  { href: "/como-adoptar", label: "Cómo se adopta" },
  { href: "/contacto", label: "Contacto" },
] as const;
