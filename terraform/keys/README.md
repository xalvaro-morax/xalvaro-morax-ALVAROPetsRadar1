# Claves SSH para la VM de Azure

Genera el par de claves antes de ejecutar `terraform apply`:

```bash
ssh-keygen -t rsa -b 4096 -f ./alvaro_pets_radar_key -N ""
```

Debes tener estos archivos en esta carpeta:

- `alvaro_pets_radar_key` (privada, no se sube a git)
- `alvaro_pets_radar_key.pub` (pública, la usa Terraform en `compute.tf`)

Conectarte a la VM después del despliegue:

```bash
ssh -i ./alvaro_pets_radar_key adminuser@<IP_PUBLICA>
```
