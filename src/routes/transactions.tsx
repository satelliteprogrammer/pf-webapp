import { keepPreviousData, useQuery } from "@tanstack/react-query";
import {
  PaginationState,
  createColumnHelper,
  flexRender,
  getCoreRowModel,
  useReactTable,
} from "@tanstack/react-table";
import { useState } from "react";

const PageSize = 30;

async function loader(page = 0) {
  const limit = PageSize;
  const offset = page * PageSize;

  return await fetch(
    `http://localhost:9000/transactions?limit=${limit}&offset=${offset}`
  ).then((response) => {
    return response.json();
  });
}

type Transaction = {
  id: number;
  date: string;
  description: string;
  value: number;
};

const columnHelper = createColumnHelper<Transaction>();

const columns = [
  columnHelper.accessor("date", {}),
  columnHelper.accessor("description", {}),
  columnHelper.accessor("value", {}),
];

export default function Transactions() {
  const [pagination, setPagination] = useState<PaginationState>({
    pageIndex: 0,
    pageSize: PageSize,
  });

  // const data: Transaction[] = useLoaderData<typeof loader>();
  const { isPending, data } = useQuery({
    queryKey: ["transactions", pagination.pageIndex],
    queryFn: () => loader(pagination.pageIndex),
    placeholderData: keepPreviousData,
  });

  const table = useReactTable({
    columns,
    data,
    getCoreRowModel: getCoreRowModel(),
    // getPaginationRowModel: getPaginationRowModel(), // not needed for server-side pagination
    manualPagination: true,
    // rowCount: , // TODO: get this from the server
    pageCount: -1,
    onPaginationChange: setPagination,
    state: {
      pagination,
    },
  });

  if (isPending) {
    return <div>Loading...</div>;
  }

  return (
    <>
      <table>
        <thead>
          {table.getHeaderGroups().map((headerGroup) => (
            <tr key={headerGroup.id}>
              {headerGroup.headers.map((header) => (
                <th key={header.id}>
                  {header.isPlaceholder
                    ? null
                    : flexRender(
                        header.column.columnDef.header,
                        header.getContext()
                      )}
                </th>
              ))}
            </tr>
          ))}
        </thead>
        <tbody>
          {table.getRowModel().rows.map((row) => (
            <tr key={row.id}>
              {row.getVisibleCells().map((cell) => (
                <td key={cell.id}>
                  {flexRender(cell.column.columnDef.cell, cell.getContext())}
                </td>
              ))}
            </tr>
          ))}
        </tbody>
      </table>
      <div>
        <button
          onClick={() => table.firstPage()}
          disabled={!table.getCanPreviousPage()}
        >
          First
        </button>
        <button
          onClick={() => table.previousPage()}
          disabled={!table.getCanPreviousPage()}
        >
          Previous
        </button>
        <button
          onClick={() => table.nextPage()}
          disabled={!table.getCanNextPage()}
        >
          Next
        </button>
        <button
          onClick={() => table.lastPage()}
          disabled={!table.getCanNextPage()}
        >
          Last
        </button>
      </div>
      <div>Page {table.getState().pagination.pageIndex + 1}</div>
    </>
  );
}
