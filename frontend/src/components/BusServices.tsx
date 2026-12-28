import { useState } from "react";
import { BusFront } from "lucide-react";
import Pagination from "./Pagination";
import { type BusService } from "../types/bus";

const SERVICES_PER_PAGE = 100;

interface BusServicesProps {
  services: BusService[];
  loading: boolean;
  error: string | null;
}

export default function BusServices({
  services,
  loading,
  error,
}: BusServicesProps) {
  const [currentPage, setCurrentPage] = useState(1);
  const [searchTerm, setSearchTerm] = useState("");
  const filteredServices = services.filter((service) =>
    service.ServiceNo.toLowerCase().includes(searchTerm.toLowerCase()),
  );
  const pageCount = Math.ceil(filteredServices.length / SERVICES_PER_PAGE);
  const pageServices = filteredServices.slice(
    (currentPage - 1) * SERVICES_PER_PAGE,
    currentPage * SERVICES_PER_PAGE,
  );
  const firstService = (currentPage - 1) * SERVICES_PER_PAGE + 1;
  const lastService = Math.min(
    currentPage * SERVICES_PER_PAGE,
    filteredServices.length,
  );

  return (
    <section aria-label="Bus services" className="services-section">
      <div className="services-intro">
        <div>
          <h2>All bus services</h2>
          <p>Browse scheduled service details.</p>
        </div>
        <div className="stop-count">
          <BusFront aria-hidden="true" size={20} />
          <span>
            {searchTerm
              ? `${filteredServices.length.toLocaleString()} matching services`
              : `${services.length.toLocaleString()} bus services`}
          </span>
        </div>
      </div>
      <div className="service-search">
        <label htmlFor="bus-service-search">Search by service number</label>
        <input
          id="bus-service-search"
          type="search"
          value={searchTerm}
          placeholder="e.g. 61 or NR6"
          autoComplete="off"
          disabled={loading || Boolean(error)}
          onChange={(event) => {
            const value = event.target.value.replace(/[^a-z0-9]/gi, "");
            setSearchTerm(value);
            setCurrentPage(1);
          }}
        />
      </div>
      {loading ? (
        <p className="loading">Loading bus services...</p>
      ) : error ? (
        <p className="loading" role="alert">{error}</p>
      ) : services.length === 0 ? (
        <p className="loading">No bus services available.</p>
      ) : filteredServices.length === 0 ? (
        <p className="loading">No bus services match that service number.</p>
      ) : (
        <>
          <Pagination
            ariaLabel="Bus service pages"
            currentPage={currentPage}
            pageCount={pageCount}
            rangeText={`Showing ${firstService}–${lastService} of ${filteredServices.length}`}
            onPageChange={setCurrentPage}
          />
          <div className="service-list">
            {pageServices.map((service) => (
              <article
                className="service-card"
                key={`${service.ServiceNo}-${service.Direction}`}
              >
                <strong className="service-number">{service.ServiceNo}</strong>
                <span className="service-operator">{service.Operator}</span>
                <span className="service-route">
                  {service.OriginCode} <span aria-hidden="true">→</span>{" "}
                  {service.DestinationCode}
                </span>
              </article>
            ))}
          </div>
        </>
      )}
    </section>
  );
}
