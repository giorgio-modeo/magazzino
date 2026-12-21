
export default function AddComponent({ columns, newRow, setNewRow, onAdd }: any) {
  return (
    <tbody>
          <tr>
            <td style={{ border: "1px solid #ccc", padding: "4px 8px" }}>
              Nuovo elemento
            </td>
     
            {columns.filter((c: { accessor: any; }) => String(c.accessor) !== "id")
              .map((col: { accessor: any; }) => (
                <td key={String(col.accessor)} style={{ border: "1px solid #ccc", padding: "4px 8px" }}>
                  <input value={String(newRow[String(col.accessor)] ?? "")}
                    onChange={(e) =>
                      setNewRow((prev: any) => ({
                        ...prev,
                        [String(col.accessor)]: e.target.value,
                      }))
                    }
                  />
                </td>
              ))}
            <td style={{ border: "1px solid #ccc", padding: "4px 8px" }}>
              <button onClick={() => {
                  onAdd!(newRow as Partial<T>);
                  setNewRow({});
                }}
              >
                Aggiungi
              </button>
            </td>
          </tr>
        </tbody>
        );
}