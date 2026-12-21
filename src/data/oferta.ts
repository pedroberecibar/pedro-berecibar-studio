// Datos de la oferta que se muestran en el sitio. Fuente: decisiones de T2.1
// (posicionamiento del repo privado, decisiones 2, 6 y 7, y entregables del paquete 4.1).
export const oferta = {
  piloto: {
    desde: "USD 400",
    nota: "Precio de lanzamiento para los 3 primeros comercios",
    plazo: "3 semanas",
    capacitacion: "Una hora de capacitación para vos o tu encargado",
  },
  garantia: {
    ajusteSinCosto: "2 semanas más",
    devolucion: "la mitad",
  },
  soporte: {
    desde: "USD 80",
    periodo: "por mes",
  },
} as const;
