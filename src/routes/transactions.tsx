import { keepPreviousData, useQuery } from "@tanstack/react-query";
import {
  ColumnFiltersState,
  createColumnHelper,
  flexRender,
  getCoreRowModel,
  PaginationState,
  useReactTable,
} from "@tanstack/react-table";
import { useContext, useMemo, useState } from "react";
import { DebounceInput } from "react-debounce-input";
import { CategoryContext } from "../store/CategoryContext";

const PageSize = 30;

type Transaction = {
  id: number;
  date: string;
  description: string;
  value: number;
  category: string;
};

async function loader(page = 0, category: string | undefined = "") {
  const url = new URL("http://localhost:9000/transactions");
  url.search = new URLSearchParams({
    limit: String(PageSize),
    offset: String(page * PageSize),
    ...(category !== "" && { category: category }),
  }).toString();

  return await fetch(url).then(async (response) => {
    return {
      transactions: (await response.json()) as Transaction[],
      totalCount: response.headers.get("x-total-count"),
    };
  });
}

const columnHelper = createColumnHelper<Transaction>();

export default function Transactions() {
  const categories = useContext(CategoryContext);

  const columns = useMemo(
    () => [
      columnHelper.accessor("date", {
        header: "Date",
        enableColumnFilter: false,
      }),
      columnHelper.accessor("description", {
        header: "Description",
        enableColumnFilter: false,
      }),
      columnHelper.accessor("value", {
        header: "Value",
        enableColumnFilter: false,
      }),
      columnHelper.accessor("category", {
        header: "Category",
        cell: (props) => {
          const [selectedCategory, setSelectedCategory] = useState(
            props.getValue() as string
          );
          return (
            <select
              value={selectedCategory}
              onChange={(e) => setSelectedCategory(e.target.value)}
            >
              {categories.map((category) => (
                <option key={category.name} value={category.name}>
                  {category.name}
                </option>
              ))}
            </select>
          );
        },
      }),
    ],
    [categories]
  );

  const [pagination, setPagination] = useState<PaginationState>({
    pageIndex: 0,
    pageSize: PageSize,
  });
  const [columnFilters, setColumnFilters] = useState<ColumnFiltersState>([
    {
      id: "category",
      value: "",
    },
  ]);

  // Static data for local editing
  const staticTransactions: Transaction[] = [
    {
      id: 1,
      date: "2024-06-01",
      description: "Coffee Shop",
      value: 4.5,
      category: "Food",
    },
    {
      id: 2,
      date: "2024-06-02",
      description: "Book Store",
      value: 15.0,
      category: "Shopping",
    },
    {
      id: 3,
      date: "2024-06-03",
      description: "Bus Ticket",
      value: 2.75,
      category: "Transport",
    },
    {
      id: 4,
      date: "2024-06-04",
      description: "Groceries",
      value: 32.2,
      category: "Food",
    },
    {
      id: 5,
      date: "2024-06-05",
      description: "Movie",
      value: 12.0,
      category: "Entertainment",
    },
  ];

  const data = {
    transactions: staticTransactions,
    totalCount: staticTransactions.length,
  };
  const isPending = false;
  const isError = false;

  const table = useReactTable({
    columns,
    data: data?.transactions ?? [],
    getCoreRowModel: getCoreRowModel(),
    manualPagination: true,
    manualFiltering: true,
    rowCount: data?.totalCount ? +data.totalCount : undefined,
    onPaginationChange: setPagination,
    onColumnFiltersChange: setColumnFilters,
    state: {
      pagination,
      columnFilters,
    },
    debugTable: true,
  });

  if (isPending) {
    return <div>Loading...</div>;
  }

  if (isError) {
    return <div>Error loading transactions</div>;
  }

  return (
    <>
      <table>
        <thead>
          {table.getHeaderGroups().map((headerGroup) => (
            <tr key={headerGroup.id}>
              {headerGroup.headers.map((header) => (
                <th key={header.id}>
                  {header.isPlaceholder ? null : (
                    <>
                      {flexRender(
                        header.column.columnDef.header,
                        header.getContext()
                      )}
                      {header.column.getCanFilter() ? (
                        <div>
                          <DebounceInput
                            debounceTimeout={275}
                            onChange={(e) =>
                              header.column.setFilterValue(e.target.value)
                            }
                          />
                        </div>
                      ) : null}
                    </>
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
