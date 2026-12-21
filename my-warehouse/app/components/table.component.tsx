"use client";

import React, { useState } from "react";

type Column<T> = {
  header: string;
  accessor: keyof T;
};

interface TableProps<T> {
  columns: Column<T>[];
  data: T[];

  onDelete?: (row: T) => void;
  onAdd?: (row: Partial<T>) => void;
}


export default function Table<T extends Record<string, any>>(
  props: TableProps<T>
) {
  const { columns, data, onDelete, onAdd } = props;

  const displayData = data.length === 0
    ? ([{} as T])
    : [...data, {} as T];


  
  return (
    <table style={{
        borderCollapse: "collapse",
        width: "100%",
        marginBottom: "1rem",
      }}
    >
      <thead>
        <tr>
          {columns.map((col) => (
            <th key={String(col.accessor)}
              style={{
                border: "1px solid #ccc",
                padding: "4px 8px",
                textAlign: "left",
              }}
            >
              {col.header}
            </th>
          ))}
          {onDelete && (
            <th style={{
                border: "1px solid #ccc",
                padding: "4px 8px",
                textAlign: "left",
              }}
            >
              Azioni
            </th>
          )}
        </tr>
      </thead>
      {data.length === 0 && (
        onAdd && (
        
      )
      )}
      <tbody >
        {data.map((row, rowIndex) => (
          <tr key={rowIndex}>
            {columns.map((col) => (
              <td key={String(col.accessor)}
                style={{ border: "1px solid #ccc", padding: "4px 8px" }}
              >

                {row[col.accessor]}
              </td>
            ))}
            {onDelete && (
              <td style={{ border: "1px solid #ccc", padding: "4px 8px" }}>
                <button onClick={() => onDelete(row)}>Elimina</button>
              </td>
            )}
          </tr>
        ))}
      </tbody>
      {}
    </table>
  );
}
