import { useEffect, useRef, useState } from "react";
import { BusFront, MapPinned } from "lucide-react";
import Map from "./components/Map";
import BusStops from "./components/BusStops";
import BusServices from "./components/BusServices";
import { type BusService, type BusStop } from "./types/bus";
import "./App.css";

function App() {
  const [busStops, setBusStops] = useState<BusStop[]>([]);
  const [busServices, setBusServices] = useState<BusService[]>([]);
  const [busStopsLoading, setBusStopsLoading] = useState(true);
  const [busServicesLoading, setBusServicesLoading] = useState(false);
  const [busServicesLoaded, setBusServicesLoaded] = useState(false);
  const [busStopsError, setBusStopsError] = useState<string | null>(null);
  const [busServicesError, setBusServicesError] = useState<string | null>(null);
  const [activePage, setActivePage] = useState<"overview" | "stops" | "services">("overview");
  const busServicesRequestStarted = useRef(false);

  useEffect(() => {
    fetch("/api/bus/stops")
      .then(res => {
        if (!res.ok) throw new Error("Failed to fetch bus stops");
        return res.json();
      })
      .then(data => setBusStops(data))
      .catch((error: unknown) => {
        console.error("Failed to fetch bus stops:", error);
        setBusStopsError("Unable to load bus stops. Please try again later.");
      })
      .finally(() => setBusStopsLoading(false));
  }, []);

  useEffect(() => {
    if (
      activePage !== "services" ||
      busServicesLoaded ||
      busServicesRequestStarted.current
    ) {
      return;
    }

    busServicesRequestStarted.current = true;
    setBusServicesError(null);
    setBusServicesLoading(true);

    fetch("/api/bus/services")
      .then((response) => {
        if (!response.ok) {
          throw new Error(`Failed to fetch bus services (HTTP ${response.status}).`);
        }
        return response.json();
      })
      .then((services: BusService[]) => {
        setBusServices(services);
        setBusServicesLoaded(true);
      })
      .catch((error: unknown) => {
        busServicesRequestStarted.current = false;
        console.error("Failed to fetch bus services:", error);
        setBusServicesError("Unable to load bus services. Please try again later.");
      })
      .finally(() => setBusServicesLoading(false));
  }, [activePage, busServicesLoaded]);

  return (
    <div className="app-shell">
      <aside className="sidebar">
        <a className="brand" href="#overview">
          <MapPinned aria-hidden="true" size={24} />
          <span>BusHub SG</span>
        </a>

        <p className="nav-label">MENU</p>
        <nav aria-label="Main navigation" className="side-nav">
          <button
            className={`nav-link ${activePage === "overview" ? "nav-link-active" : ""}`}
            type="button"
            aria-current={activePage === "overview" ? "page" : undefined}
            onClick={() => setActivePage("overview")}
          >
            <MapPinned aria-hidden="true" size={19} />
            <span>Map Overview</span>
          </button>
          <button
            className={`nav-link ${activePage === "services" ? "nav-link-active" : ""}`}
            type="button"
            aria-current={activePage === "services" ? "page" : undefined}
            onClick={() => setActivePage("services")}
          >
            <BusFront aria-hidden="true" size={19} />
            <span>Bus Services</span>
          </button>
          <button
            className={`nav-link ${activePage === "stops" ? "nav-link-active" : ""}`}
            type="button"
            aria-current={activePage === "stops" ? "page" : undefined}
            onClick={() => setActivePage("stops")}
          >
            <BusFront aria-hidden="true" size={19} />
            <span>Bus Stops</span>
          </button>
        </nav>
      </aside>

      <main className="main-content">
        {activePage === "overview" ? (
          <Map
            busStops={busStops}
            loading={busStopsLoading}
            error={busStopsError}
          />
        ) : activePage === "stops" ? (
          <BusStops
            busStops={busStops}
            loading={busStopsLoading}
            error={busStopsError}
          />
        ) : (
          <BusServices
            services={busServices}
            loading={
              busServicesLoading ||
              (!busServicesLoaded && busServicesError === null)
            }
            error={busServicesError}
          />
        )}
      </main>
    </div>
  );
}

export default App;
