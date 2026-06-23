import { LostPet } from 'src/core/db/entities/lost_pets.entity';
import { PetSpecie } from 'src/core/enums/pet-specie.enum';
import { PetColor } from 'src/core/enums/pet-color.enum';
import { PetSize } from 'src/core/enums/pet-size.enum';

const specieLabel: Record<PetSpecie, string> = {
    [PetSpecie.DOG]: 'Perro',
    [PetSpecie.CAT]: 'Gato',
    [PetSpecie.BIRD]: 'Ave',
    [PetSpecie.OTHER]: 'Otro',
};

const colorLabel: Record<PetColor, string> = {
    [PetColor.BLACK]: 'Negro',
    [PetColor.WHITE]: 'Blanco',
    [PetColor.BROWN]: 'Café',
    [PetColor.GRAY]: 'Gris',
    [PetColor.OTHER]: 'Otro',
};

const sizeLabel: Record<PetSize, string> = {
    [PetSize.SMALL]: 'Pequeño',
    [PetSize.MEDIUM]: 'Mediano',
    [PetSize.LARGE]: 'Grande',
    [PetSize.GIANT]: 'Gigante',
};

export const generateLostPetEmailTemplate = (pet: LostPet, mapUrl: string): string => {
    const lostDate = new Date(pet.lost_date).toLocaleDateString('es-MX', {
        year: 'numeric',
        month: 'long',
        day: 'numeric',
    });

    return `<!DOCTYPE html>
<html lang="es">
<head>
  <meta charset="UTF-8" />
  <meta name="viewport" content="width=device-width, initial-scale=1.0" />
  <title>Mascota perdida registrada</title>
</head>
<body style="margin:0;padding:0;background-color:#f4f6f9;font-family:'Segoe UI',Arial,sans-serif;">
  <table width="100%" cellpadding="0" cellspacing="0" style="background-color:#f4f6f9;padding:32px 0;">
    <tr>
      <td align="center">
        <table width="600" cellpadding="0" cellspacing="0" style="background-color:#ffffff;border-radius:12px;overflow:hidden;box-shadow:0 4px 24px rgba(0,0,0,0.08);max-width:600px;width:100%;">

          <!-- Header -->
          <tr>
            <td style="background:linear-gradient(135deg,#e53e3e 0%,#c53030 100%);padding:36px 40px;text-align:center;">
              <div style="font-size:48px;margin-bottom:12px;">🐾</div>
              <h1 style="color:#ffffff;margin:0;font-size:26px;font-weight:700;letter-spacing:-0.5px;">Registro de Mascota Perdida</h1>
              <p style="color:rgba(255,255,255,0.85);margin:8px 0 0;font-size:15px;">Tu reporte ha sido registrado en ALVAROPetsRadar</p>
            </td>
          </tr>

          <!-- Greeting -->
          <tr>
            <td style="padding:32px 40px 0;">
              <p style="margin:0;font-size:16px;color:#2d3748;">Hola, <strong>${pet.owner_name}</strong> 👋</p>
              <p style="margin:12px 0 0;font-size:15px;color:#4a5568;line-height:1.6;">
                Recibimos el reporte de tu mascota perdida. Hemos registrado la información y te notificaremos de inmediato si alguien la encuentra cerca de la zona indicada.
              </p>
            </td>
          </tr>

          <!-- Pet Info Card -->
          <tr>
            <td style="padding:24px 40px;">
              <div style="background-color:#fff5f5;border-left:4px solid #e53e3e;border-radius:8px;padding:20px 24px;">
                <h2 style="margin:0 0 16px;font-size:18px;color:#c53030;font-weight:700;">Datos de ${pet.name}</h2>
                <table width="100%" cellpadding="0" cellspacing="0">
                  <tr>
                    <td style="padding:6px 0;width:40%;font-size:14px;color:#718096;font-weight:600;">Especie</td>
                    <td style="padding:6px 0;font-size:14px;color:#2d3748;">${specieLabel[pet.species]}</td>
                  </tr>
                  <tr>
                    <td style="padding:6px 0;font-size:14px;color:#718096;font-weight:600;">Raza</td>
                    <td style="padding:6px 0;font-size:14px;color:#2d3748;">${pet.breed}</td>
                  </tr>
                  <tr>
                    <td style="padding:6px 0;font-size:14px;color:#718096;font-weight:600;">Color</td>
                    <td style="padding:6px 0;font-size:14px;color:#2d3748;">${colorLabel[pet.color]}</td>
                  </tr>
                  <tr>
                    <td style="padding:6px 0;font-size:14px;color:#718096;font-weight:600;">Tamaño</td>
                    <td style="padding:6px 0;font-size:14px;color:#2d3748;">${sizeLabel[pet.size]}</td>
                  </tr>
                  <tr>
                    <td style="padding:6px 0;font-size:14px;color:#718096;font-weight:600;">Descripción</td>
                    <td style="padding:6px 0;font-size:14px;color:#2d3748;">${pet.description}</td>
                  </tr>
                  <tr>
                    <td style="padding:6px 0;font-size:14px;color:#718096;font-weight:600;">Dirección</td>
                    <td style="padding:6px 0;font-size:14px;color:#2d3748;">${pet.address}</td>
                  </tr>
                  <tr>
                    <td style="padding:6px 0;font-size:14px;color:#718096;font-weight:600;">Fecha de pérdida</td>
                    <td style="padding:6px 0;font-size:14px;color:#2d3748;">${lostDate}</td>
                  </tr>
                </table>
                ${pet.photo_url ? `<img src="${pet.photo_url}" alt="Foto de ${pet.name}" style="margin-top:16px;width:100%;max-height:260px;object-fit:cover;border-radius:8px;display:block;" />` : ''}
              </div>
            </td>
          </tr>

          <!-- Map -->
          <tr>
            <td style="padding:0 40px 24px;">
              <p style="margin:0 0 12px;font-size:14px;color:#718096;font-weight:600;text-transform:uppercase;letter-spacing:0.5px;">Ubicación registrada</p>
              <img src="${mapUrl}" alt="Mapa de ubicación" width="520" style="width:100%;border-radius:10px;display:block;border:1px solid #e2e8f0;" />
            </td>
          </tr>

          <!-- Info box -->
          <tr>
            <td style="padding:0 40px 32px;">
              <div style="background-color:#ebf8ff;border-radius:8px;padding:16px 20px;text-align:center;">
                <p style="margin:0;font-size:14px;color:#2b6cb0;line-height:1.6;">
                  📡 <strong>ALVAROPetsRadar está activo.</strong> Si alguien reporta una mascota encontrada en un radio de 500 metros, recibirás una notificación automática en este correo.
                </p>
              </div>
            </td>
          </tr>

          <!-- Footer -->
          <tr>
            <td style="background-color:#f7fafc;padding:24px 40px;text-align:center;border-top:1px solid #e2e8f0;">
              <p style="margin:0;font-size:13px;color:#a0aec0;">© 2025 ALVAROPetsRadar · Todos los derechos reservados</p>
              <p style="margin:6px 0 0;font-size:12px;color:#cbd5e0;">Este correo fue generado automáticamente. Por favor no respondas a este mensaje.</p>
            </td>
          </tr>

        </table>
      </td>
    </tr>
  </table>
</body>
</html>`;
};
