# Infraestructura (Persona B)

```
infra/
├── docker/    Dockerfile del backend y del frontend (se agregan al inicializar cada proyecto)
└── nginx/     Proxy inverso y HTTPS para producción
```

## Entornos

| Entorno | Propósito |
|---|---|
| Desarrollo | Local, con `docker compose up -d db` |
| Pruebas (staging) | Validación con el refugio antes de publicar |
| Producción | Sitio público con dominio institucional y HTTPS |

## Pendiente de definir

- Proveedor de hosting (VPS básico o plataforma gestionada) y dominio del refugio.
- Almacenamiento de fotos en producción.
- Servicio de correo.
- Estrategia de respaldos y monitoreo.
