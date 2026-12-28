import { useEffect, useState } from "react";
import ReactPaginateExport from "react-paginate";

// Vite exposes this UMD package's component through a nested default export.
const ReactPaginate = (
  ReactPaginateExport as unknown as {
    default: typeof ReactPaginateExport;
  }
).default;

interface PaginationProps {
  ariaLabel: string;
  currentPage: number;
  pageCount: number;
  rangeText: string;
  onPageChange: (page: number) => void;
}

export default function Pagination({
  ariaLabel,
  currentPage,
  pageCount,
  rangeText,
  onPageChange,
}: PaginationProps) {
  const [pageRangeDisplayed, setPageRangeDisplayed] = useState(5);

  useEffect(() => {
    function updatePageRange() {
      if (window.innerWidth <= 480) {
        setPageRangeDisplayed(1);
      } else if (window.innerWidth <= 768) {
        setPageRangeDisplayed(3);
      } else {
        setPageRangeDisplayed(5);
      }
    }

    updatePageRange();
    window.addEventListener("resize", updatePageRange);
    return () => window.removeEventListener("resize", updatePageRange);
  }, []);

  return (
    <nav aria-label={ariaLabel} className="pagination">
      <ReactPaginate
        pageCount={pageCount}
        pageRangeDisplayed={pageRangeDisplayed}
        marginPagesDisplayed={1}
        breakLabel="…"
        previousLabel={
          <>
            <span className="pagination-label">Previous</span>
            <span aria-hidden="true" className="pagination-arrow">‹</span>
          </>
        }
        nextLabel={
          <>
            <span className="pagination-label">Next</span>
            <span aria-hidden="true" className="pagination-arrow">›</span>
          </>
        }
        previousAriaLabel="Previous page"
        nextAriaLabel="Next page"
        breakAriaLabels={{
          forward: "Jump forward",
          backward: "Jump backward",
        }}
        forcePage={currentPage - 1}
        onPageChange={({ selected }) => onPageChange(selected + 1)}
        containerClassName="pagination-controls"
        pageClassName="pagination-item"
        pageLinkClassName="pagination-button"
        activeClassName="pagination-active"
        activeLinkClassName="pagination-current"
        previousClassName="pagination-item"
        previousLinkClassName="pagination-button"
        nextClassName="pagination-item"
        nextLinkClassName="pagination-button"
        breakClassName="pagination-item pagination-break"
        breakLinkClassName="pagination-button pagination-ellipsis"
        disabledClassName="pagination-disabled"
      />
      <span className="pagination-range">{rangeText}</span>
    </nav>
  );
}
