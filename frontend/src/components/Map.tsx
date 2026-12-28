import {
  MapContainer,
  TileLayer,
  Marker,
  Popup,
  useMap,
} from "react-leaflet";
import { divIcon } from "leaflet";
import MarkerClusterGroup from "react-leaflet-cluster";

import "leaflet/dist/leaflet.css";
import "react-leaflet-cluster/dist/assets/MarkerCluster.css";
import "react-leaflet-cluster/dist/assets/MarkerCluster.Default.css";
import { BusFront } from "lucide-react";
import { type BusStop } from "../types/bus";

const BUS_STOP_ZOOM_FOCUS = 18;
const BUS_STOP_ICON = divIcon({
  className: "bus-stop-div-icon",
  html: '<span class="bus-stop-marker"></span>',
  iconSize: [16, 16],
  iconAnchor: [8, 8],
});

interface MapProps {
  busStops: BusStop[];
  loading: boolean;
  error: string | null;
}

function BusStopMarker({ stop }: { stop: BusStop }) {
  const map = useMap();

  function centerAndZoomOnStop() {
    map.flyTo([stop.Latitude, stop.Longitude], BUS_STOP_ZOOM_FOCUS);
  }

  return (
    <Marker
      position={[stop.Latitude, stop.Longitude]}
      icon={BUS_STOP_ICON}
      eventHandlers={{ click: centerAndZoomOnStop }}
    >
      <Popup>
        <strong>{stop.Description}</strong>
        <br />
        Bus Stop: {stop.BusStopCode}
        <br />
        Road: {stop.RoadName}
        <br />
        <button
          type="button"
          onClick={() => console.log("Selected stop:", stop.BusStopCode)}
        >
          View details
        </button>
      </Popup>
    </Marker>
  );
}

export default function BusStops({ busStops, loading, error }: MapProps) {
  return (
    <section aria-label="Bus stop map" className="map-section" id="bus-stops">
      <div className="stops-intro">
        <div>
          <h2>Bus stop locations</h2>
          <p>Explore bus stops across the island.</p>
        </div>
        <div className="stop-count">
          <BusFront aria-hidden="true" size={20} />
          <span>{busStops.length.toLocaleString()} bus stops</span>
        </div>
      </div>
      {loading ? (
        <p className="loading">Loading bus stops...</p>
      ) : error ? (
        <p className="loading" role="alert">{error}</p>
      ) : busStops.length === 0 ? (
        <p className="loading">No bus stops available.</p>
      ) : (
        <div className="bus-stop-map">
          <MapContainer
            center={[1.3521, 103.8198]}
            zoom={12}
            maxZoom={BUS_STOP_ZOOM_FOCUS}
            style={{ height: "100%", width: "100%" }}
          >
            <TileLayer
              attribution="&copy; OpenStreetMap contributors"
              url="https://{s}.tile.openstreetmap.org/{z}/{x}/{y}.png"
            />

            <MarkerClusterGroup chunkedLoading maxClusterRadius={40} showCoverageOnHover={false}>
              {busStops.map((stop) => (
                <BusStopMarker key={stop.BusStopCode} stop={stop} />
              ))}
            </MarkerClusterGroup>
          </MapContainer>
        </div>
      )}
    </section>
  );
}