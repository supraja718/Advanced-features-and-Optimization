import React, { useEffect } from 'react';
import { useDispatch, useSelector } from 'react-redux';
import { fetchProducts } from '../features/productsSlice';

export default function ProductList() {
  const dispatch = useDispatch();
  const { items, status, pagination } = useSelector((state) => state.products);
  const [page, setPage] = React.useState(1);

  useEffect(() => {
    dispatch(fetchProducts({ page, limit: 10 }));
  }, [dispatch, page]);

  return (
    <div>
      <h3>Products</h3>
      {status === 'loading' && <div>Loading...</div>}
      <ul>
        {items.map((p) => (
          <li key={p._id}>
            <strong>{p.name}</strong> — ${p.price}
            {p.image && <img src={p.image} alt={p.name} style={{ height: 50, marginLeft: 8 }} />}
          </li>
        ))}
      </ul>

      {pagination && (
        <div style={{ marginTop: 12 }}>
          <button onClick={() => setPage(Math.max(1, page - 1))} disabled={page === 1}>
            Prev
          </button>
          <span style={{ margin: '0 8px' }}>{page} / {pagination.totalPages}</span>
          <button onClick={() => setPage(Math.min(pagination.totalPages, page + 1))} disabled={page === pagination.totalPages}>
            Next
          </button>
        </div>
      )}
    </div>
  );
}
