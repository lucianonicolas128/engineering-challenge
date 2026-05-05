import React, { createContext, useCallback, useContext, useState } from "react";

const DataContext = createContext();

export function DataProvider({ children }) {
  const [items, setItems] = useState([]);
  const [meta, setMeta] = useState(null);
  const [loading, setLoading] = useState(false);
  const [error, setError] = useState(null);

  const fetchItems = useCallback(
    async ({ q = "", page = 1, limit = 50 } = {}) => {
      setLoading(true);
      setError(null);

      try {
        const params = new URLSearchParams({
          page,
          limit,
          ...(q && { q }),
        });

        const res = await fetch(`/api/items?${params}`);

        if (!res.ok) throw new Error("Error fetching items");

        const json = await res.json();

        setItems(json.data);
        setMeta(json.meta);
      } catch (err) {
        setError(err.message);
      } finally {
        setLoading(false);
      }
    },
    [],
  );

  return (
    <DataContext.Provider value={{ items, meta, loading, error, fetchItems }}>
      {children}
    </DataContext.Provider>
  );
}

export const useData = () => useContext(DataContext);
