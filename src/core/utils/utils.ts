import { envs } from "src/config/envs";

export const generateMapBoxImage = (lat: number, lon: number): string => {
    const accessToken = envs.MAPBOX_TOKEN;
    const zoom = 14;
    const width = 800;
    const height = 400;

    return `https://api.mapbox.com/styles/v1/mapbox/streets-v12/static/pin-s+f74e4e(${lon},${lat})/${lon},${lat},${zoom}/${width}x${height}?access_token=${accessToken}`;
};

export const generateMapBoxImageTwoPoints = (
    lostLat: number,
    lostLon: number,
    foundLat: number,
    foundLon: number,
): string => {
    const accessToken = envs.MAPBOX_TOKEN;
    const width = 800;
    const height = 400;

    const lostPin = `pin-s+f74e4e(${lostLon},${lostLat})`;
    const foundPin = `pin-s+4caf50(${foundLon},${foundLat})`;

    return `https://api.mapbox.com/styles/v1/mapbox/streets-v12/static/${lostPin},${foundPin}/auto/${width}x${height}?padding=60&access_token=${accessToken}`;
};

export const generateMapboxImage = (lat: number, lon: number): string => {
    const accessToken = envs.MAPBOX_TOKEN;
    const zoom = 11;
    const width = 800;
    const height = 400;

    return `https://api.mapbox.com/styles/v1/mapbox/light-v11/static/pin-s-l+000(${lon},${lat})/${lon},${lat},${zoom}/${width}x${height}?access_token=${accessToken}`;
};