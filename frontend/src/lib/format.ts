const TZ = "America/Guayaquil";

const dateFmt = new Intl.DateTimeFormat("es-EC", { dateStyle: "medium", timeZone: TZ });
const dateTimeFmt = new Intl.DateTimeFormat("es-EC", {
  dateStyle: "medium",
  timeStyle: "short",
  timeZone: TZ,
});

// Zona horaria fija para que servidor y navegador muestren lo mismo.
export const formatDate = (iso: string) => dateFmt.format(new Date(iso));
export const formatDateTime = (iso: string) => dateTimeFmt.format(new Date(iso));
