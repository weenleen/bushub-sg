import { useState } from "react";
import { BusFront } from "lucide-react";
import Pagination from "./Pagination";
import { type BusStop } from "../types/bus";

const STOPS_PER_PAGE = 100;

interface BusStopsProps {
  busStops: BusStop[];
  loading: boolean;
  error: string | null;
}

export default function BusStops({
  busStops,
  loading,
  error,
}: BusStopsProps) {
  const [currentPage, setCurrentPage] = useState(1);
  const [searchTerm, setSearchTerm] = useState("");
  const filteredStops = busStops.filter((busStop) =>
    busStop.BusStopCode.toLowerCase().includes(searchTerm.toLowerCase()),
  );
  const pageCount = Math.ceil(filteredStops.length / STOPS_PER_PAGE);
  const pageStops = filteredStops.slice(
    (currentPage - 1) * STOPS_PER_PAGE,
    currentPage * STOPS_PER_PAGE,
  );
  const firstStop = (currentPage - 1) * STOPS_PER_PAGE + 1;
  const lastStop = Math.min(
    currentPage * STOPS_PER_PAGE,
    filteredStops.length,
  );

  return (
    <section aria-label="Bus stops" className="stops-section">
      <div className="stops-intro">
        <div>
          <h2>All bus stops</h2>
          <p>Browse scheduled stop details.</p>
        </div>
        <div className="stop-count">
          <BusFront aria-hidden="true" size={20} />
          <span>
            {searchTerm
              ? `${filteredStops.length.toLocaleString()} matching stops`
              : `${busStops.length.toLocaleString()} bus stops`}
          </span>
        </div>
      </div>
      <div className="stop-search">
        <label htmlFor="bus-stop-search">Search by stop number</label>
        <input
          id="bus-stop-search"
          type="search"
          value={searchTerm}
          placeholder="e.g. 83139"
          autoComplete="off"
          disabled={loading || Boolean(error)}
          onChange={(event) => {
            const value = event.target.value.replace(/[^0-9]/gi, "");
            setSearchTerm(value);
            setCurrentPage(1);
          }}
        />
      </div>
      {loading ? (
        <p className="loading">Loading bus stops...</p>
      ) : error ? (
        <p className="loading" role="alert">{error}</p>
      ) : busStops.length === 0 ? (
        <p className="loading">No bus stops available.</p>
      ) : filteredStops.length === 0 ? (
        <p className="loading">No bus stops match that stop number.</p>
      ) : (
        <>
          <Pagination
            ariaLabel="Bus stop pages"
            currentPage={currentPage}
            pageCount={pageCount}
            rangeText={`Showing ${firstStop}–${lastStop} of ${filteredStops.length}`}
            onPageChange={setCurrentPage}
          />
          <div className="stop-list">
            {pageStops.map((stop) => (
              <article
                className="stop-card"
                key={`${stop.BusStopCode}`}
              >
                <strong className="stop-number">{stop.BusStopCode}</strong>
                <span className="stop-operator">{stop.RoadName}</span>
                <span className="stop-route">{stop.Description}</span>
              </article>
            ))}
          </div>
        </>
      )}
    </section>
  );
}
