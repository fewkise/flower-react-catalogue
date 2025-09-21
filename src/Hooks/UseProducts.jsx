import { useEffect, useState } from 'react';
import { useParams } from "react-router-dom";
const URL = 'http://localhost:3001/product';

export default function useProducts(url = URL) {
  const [products, setProducts] = useState([]);
  const [loading, setLoading] = useState(true);
  const [error, setError] = useState(null);
  useEffect(() => {
    let mounted = true;

    async function load() {
      try {
        const res = await fetch(url);
        if (!res.ok) throw new Error(`HTTP ${res.status}`);
        const data = await res.json();
        console.log('fetched data', data);
        const items = Array.isArray(data) ? data : (Array.isArray(data.product) ? data.product : []);
        if (mounted) setProducts(items);
      } catch (e) {
        if (mounted) setError(e);
      } finally {
        if (mounted) setLoading(false);
      }
    }

    load();
    return () => { mounted = false; };
  }, [url]);

  return { products, loading, error };
}