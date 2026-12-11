import { GOOGLE_API_KEY } from '@env';

type Coordinates = {
  latitude: number;
  longitude: number;
};

type Step = {
  end_location: {
    lat: number;
    lng: number;
  };
};

type Leg = {
  steps: Step[];
};

type Route = {
  legs: Leg[];
};

const isValidCoordinate = (c: Coordinates | null | undefined): c is Coordinates =>
  !!c &&
  typeof c.latitude === 'number' &&
  typeof c.longitude === 'number' &&
  Number.isFinite(c.latitude) &&
  Number.isFinite(c.longitude) &&
  Math.abs(c.latitude) <= 90 &&
  Math.abs(c.longitude) <= 180;

export const getDirections = async (
  origin: Coordinates,
  destination: Coordinates
) => {
  if (!isValidCoordinate(origin) || !isValidCoordinate(destination)) {
    return [];
  }

  const params = new URLSearchParams({
    origin: `${origin.latitude},${origin.longitude}`,
    destination: `${destination.latitude},${destination.longitude}`,
    mode: 'walking',
    alternatives: 'true',
    key: GOOGLE_API_KEY,
  });
  const url = `https://maps.googleapis.com/maps/api/directions/json?${params.toString()}`;

  try {
    const response = await fetch(url);
    const json = await response.json();

    if (json.status !== 'OK') {
      //console.error('Google Directions API error:', json.status);
      //throw new Error(`Google Directions API error: ${json.status}`);
    }

    if (json.routes && json.routes.length > 0) {
      // Return all route data, including legs, for flexibility
      return json.routes.map((route: Route) => route);
    } 
    else {
      return [];
    }
  } catch (error) {
      return [];
  }
};