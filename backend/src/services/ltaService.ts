const BASE_URL =
  "https://datamall2.mytransport.sg/ltaodataservice";

export async function getBusStops() {
  const allStops = [];
  let skip = 0;

  while (true) {
    const url = new URL(`${BASE_URL}/BusStops`);
    url.searchParams.set("$skip", String(skip));

    const response = await fetch(url, {
      headers: {
        AccountKey: process.env.LTA_API_KEY!,
        Accept: "application/json",
      },
    });

    if (!response.ok)
      throw new Error(`LTA error: ${response.status}`);

    const data = await response.json();
    const stops = data.value ?? [];

    allStops.push(...stops);

    if (stops.length === 0) 
      break;

    skip += stops.length;
  }

  return allStops;
}

export async function getBusServices() {
  const allServices = [];
  let skip = 0;

  while (true) {
    const url = new URL(`${BASE_URL}/BusServices`);
    url.searchParams.set("$skip", String(skip));

    const response = await fetch(url, {
      headers: {
        AccountKey: process.env.LTA_API_KEY!,
        Accept: "application/json",
      },
    });

    if (!response.ok) {
      throw new Error(`LTA error: ${response.status}`);
    }

    const data = await response.json();
    const services = data.value ?? [];
    allServices.push(...services);

    if (services.length < 500) {
      break;
    }

    skip += services.length;
  }

  return allServices;
}
