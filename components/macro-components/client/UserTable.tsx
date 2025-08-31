"use client";

import localDatabase from "@/db";
import {
  createColumnHelper,
  flexRender,
  getCoreRowModel,
  TableOptions,
  useReactTable,
} from "@tanstack/react-table";
import { useState } from "react";

type data = {
  todo_id: number;
  title: string;
  content: string;
};

const todos = localDatabase.todoTable;

const columnsHelper = createColumnHelper<data>();
const columns = [
  columnsHelper.accessor("todo_id", {
    header: () => "Id",
    cell: (info) => <p className="md:w-20 w-8 text-center">{info.getValue()}</p>,
  }),
  columnsHelper.accessor("title", {
    header: () => "Title",
    cell: (info) => <p className="md:w-52">{info.getValue()}</p>,
  }),
  columnsHelper.accessor("content", {
    header: () => "Content",
    cell: (info) => <p>{info.getValue()}</p>,
  }),
];
const UserTable = () => {
  const [values, setValues] = useState(todos);
  const table = useReactTable({
    data: values,
    columns,
    debugTable: true,
    getCoreRowModel: getCoreRowModel(),
    columnResizeMode: "onChange",
  });
  return (
    <div className="w-full md:px-6 px-3">
      <table>
        <thead className="border-b-[2px] border-black bg-black/90 text-white">
          {table.getHeaderGroups().map((headerGroup) => (
            <tr key={headerGroup.id} className="h-10">
              {headerGroup.headers.map((header) => (
                <th key={header.id}>
                  <div className="font-semibold flex justify-center">
                    {flexRender(
                      header.column.columnDef.header,
                      header.getContext()
                    )}
                  </div>
                </th>
              ))}
            </tr>
          ))}
        </thead>
        <tbody>
          {table.getRowModel().rows.map((row) => (
            <tr
              key={row.id}
              className="border-b-[1.4px] border-black even:bg-white/30"
            >
              {row.getVisibleCells().map((cell) => (
                <td key={cell.id} className="py-2">
                  {flexRender(cell.column.columnDef.cell, cell.getContext())}
                </td>
              ))}
            </tr>
          ))}
        </tbody>
      </table>
    </div>
  );
};

export default UserTable;
