import css from "./Pagination.module.css";
import ReactPaginate from "react-paginate";

interface PaginationProps {
    pageCount: number;
    currentPage: number;
    onPageChange: (selectedPage: number) => void;
}

export default function Pagination({
    pageCount,
    currentPage,
    onPageChange,
}: PaginationProps) {
    if (pageCount <= 1) return null;

    // react-paginate's packaging can expose the component as the default property
    // when consumed with different module interop settings. Normalize it here so
    // we always render a valid React component (function or class), not an object.
    /* eslint-disable @typescript-eslint/no-explicit-any */
    const ReactPaginateComponent: any = (ReactPaginate as any).default ?? ReactPaginate;
    /* eslint-enable @typescript-eslint/no-explicit-any */

    return (
        <ReactPaginateComponent
            pageCount={pageCount}
            pageRangeDisplayed={2}
            marginPagesDisplayed={1}
            forcePage={currentPage - 1}
            onPageChange={(data: { selected: number }) => onPageChange(data.selected + 1)}
            containerClassName={css.pagination}
            activeClassName={css.active}
            previousLabel={"←"}
            nextLabel={"→"}
        />
    );
}