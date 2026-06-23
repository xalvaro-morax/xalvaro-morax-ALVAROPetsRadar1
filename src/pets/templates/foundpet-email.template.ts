import { FoundPet } from 'src/core/db/entities/found_pets.entity';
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

export const generateFoundPetEmailTemplate = (
    foundPet: FoundPet,
    lostPet: LostPet,
    mapUrl: string,
): string => {
    const foundDate = new Date(foundPet.found_date).toLocaleDateString('es-MX', {
        year: 'numeric',
        month: 'long',
        day: 'numeric',
    });

    return `<!DOCTYPE html>
<html lang="es">
<head>
  <meta charset="UTF-8" />
  <meta name="viewport" content="width=device-width, initial-scale=1.0" />
  <title>Posible avistamiento de tu mascota</title>
</head>
<body style="margin:0;padding:0;background-color:#f4f6f9;font-family:'Segoe UI',Arial,sans-serif;">
  <table width="100%" cellpadding="0" cellspacing="0" style="background-color:#f4f6f9;padding:32px 0;">
    <tr>
      <td align="center">
        <table width="600" cellpadding="0" cellspacing="0" style="background-color:#ffffff;border-radius:12px;overflow:hidden;box-shadow:0 4px 24px rgba(0,0,0,0.08);max-width:600px;width:100%;">

          <!-- Header -->
          <tr>
            <td style="background:linear-gradient(135deg,#38a169 0%,#276749 100%);padding:36px 40px;text-align:center;">
              <div style="font-size:48px;margin-bottom:12px;">🔍</div>
              <h1 style="color:#ffffff;margin:0;font-size:26px;font-weight:700;letter-spacing:-0.5px;">¡Posible avistamiento de ${lostPet.name}!</h1>
              <p style="color:rgba(255,255,255,0.85);margin:8px 0 0;font-size:15px;">Alguien encontró una mascota cerca de donde se perdió</p>
            </td>
          </tr>

          <!-- Greeting -->
          <tr>
            <td style="padding:32px 40px 0;">
              <p style="margin:0;font-size:16px;color:#2d3748;">Hola, <strong>${lostPet.owner_name}</strong> 👋</p>
              <p style="margin:12px 0 0;font-size:15px;color:#4a5568;line-height:1.6;">
                Buenas noticias: se ha reportado una mascota encontrada a menos de <strong>500 metros</strong> de donde perdiste a <strong>${lostPet.name}</strong>. Revisa los datos a continuación y contacta a quien la encontró si crees que podría ser tu mascota.
              </p>
            </td>
          </tr>

          <!-- Found Pet Info -->
          <tr>
            <td style="padding:24px 40px 0;">
              <div style="background-color:#f0fff4;border-left:4px solid #38a169;border-radius:8px;padding:20px 24px;">
                <h2 style="margin:0 0 16px;font-size:18px;color:#276749;font-weight:700;">Mascota encontrada</h2>
                <table width="100%" cellpadding="0" cellspacing="0">
                  <tr>
                    <td style="padding:6px 0;width:40%;font-size:14px;color:#718096;font-weight:600;">Especie</td>
                    <td style="padding:6px 0;font-size:14px;color:#2d3748;">${specieLabel[foundPet.species]}</td>
                  </tr>
                  ${foundPet.breed ? `
                  <tr>
                    <td style="padding:6px 0;font-size:14px;color:#718096;font-weight:600;">Raza</td>
                    <td style="padding:6px 0;font-size:14px;color:#2d3748;">${foundPet.breed}</td>
                  </tr>` : ''}
                  <tr>
                    <td style="padding:6px 0;font-size:14px;color:#718096;font-weight:600;">Color</td>
                    <td style="padding:6px 0;font-size:14px;color:#2d3748;">${colorLabel[foundPet.color]}</td>
                  </tr>
                  <tr>
                    <td style="padding:6px 0;font-size:14px;color:#718096;font-weight:600;">Tamaño</td>
                    <td style="padding:6px 0;font-size:14px;color:#2d3748;">${sizeLabel[foundPet.size]}</td>
                  </tr>
                  <tr>
                    <td style="padding:6px 0;font-size:14px;color:#718096;font-weight:600;">Descripción</td>
                    <td style="padding:6px 0;font-size:14px;color:#2d3748;">${foundPet.description}</td>
                  </tr>
                  <tr>
                    <td style="padding:6px 0;font-size:14px;color:#718096;font-weight:600;">Lugar</td>
                    <td style="padding:6px 0;font-size:14px;color:#2d3748;">${foundPet.address}</td>
                  </tr>
                  <tr>
                    <td style="padding:6px 0;font-size:14px;color:#718096;font-weight:600;">Fecha</td>
                    <td style="padding:6px 0;font-size:14px;color:#2d3748;">${foundDate}</td>
                  </tr>
                </table>
                ${foundPet.photo_url ? `<img src="${foundPet.photo_url}" alt="Foto de mascota encontrada" style="margin-top:16px;width:100%;max-height:260px;object-fit:cover;border-radius:8px;display:block;" />` : ''}
              </div>
            </td>
          </tr>

          <!-- Finder Contact -->
          <tr>
            <td style="padding:20px 40px 0;">
              <div style="background-color:#fffbeb;border-left:4px solid #d69e2e;border-radius:8px;padding:20px 24px;">
                <h2 style="margin:0 0 16px;font-size:18px;color:#b7791f;font-weight:700;">Contacto de quien la encontró</h2>
                <table width="100%" cellpadding="0" cellspacing="0">
                  <tr>
                    <td style="padding:6px 0;width:40%;font-size:14px;color:#718096;font-weight:600;">Nombre</td>
                    <td style="padding:6px 0;font-size:14px;color:#2d3748;">${foundPet.finder_name}</td>
                  </tr>
                  <tr>
                    <td style="padding:6px 0;font-size:14px;color:#718096;font-weight:600;">Correo</td>
                    <td style="padding:6px 0;font-size:14px;"><a href="mailto:${foundPet.finder_email}" style="color:#d69e2e;text-decoration:none;">${foundPet.finder_email}</a></td>
                  </tr>
                  <tr>
                    <td style="padding:6px 0;font-size:14px;color:#718096;font-weight:600;">Teléfono</td>
                    <td style="padding:6px 0;font-size:14px;"><a href="tel:${foundPet.finder_phone}" style="color:#d69e2e;text-decoration:none;">${foundPet.finder_phone}</a></td>
                  </tr>
                </table>
              </div>
            </td>
          </tr>

          <!-- Map -->
          <tr>
            <td style="padding:24px 40px;">
              <p style="margin:0 0 8px;font-size:14px;color:#718096;font-weight:600;text-transform:uppercase;letter-spacing:0.5px;">Mapa de ubicaciones</p>
              <p style="margin:0 0 12px;font-size:13px;color:#a0aec0;">
                📍 <span style="color:#e53e3e;font-weight:600;">Rojo</span> — donde se perdió ${lostPet.name} &nbsp;|&nbsp;
                📍 <span style="color:#38a169;font-weight:600;">Verde</span> — donde fue encontrada la mascota
              </p>
              <img src="${mapUrl}" alt="Mapa de ubicaciones" width="520" style="width:100%;border-radius:10px;display:block;border:1px solid #e2e8f0;" />
            </td>
          </tr>

          <!-- CTA -->
          <tr>
            <td style="padding:0 40px 32px;text-align:center;">
              <div style="background-color:#fff5f5;border-radius:8px;padding:16px 20px;">
                <p style="margin:0;font-size:14px;color:#c53030;line-height:1.6;">
                  ⚠️ <strong>Importante:</strong> Si confirmas que es tu mascota, comunícate directamente con <strong>${foundPet.finder_name}</strong>. ALVAROPetsRadar no gestiona la entrega de mascotas.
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
