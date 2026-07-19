import React, { useEffect, useState } from 'react';
import { Package, Search, Plus, Edit, Trash2, Loader2 } from 'lucide-react';
import { Link, useNavigate } from 'react-router-dom';
import { useAppDispatch, useAppSelector } from '../redux/hooks';
import { fetchProductsThunk, deleteProductThunk } from '../redux/thunks/productThunks';

const ProductsList: React.FC = () => {
  const dispatch = useAppDispatch();
  const navigate = useNavigate();
  const { products, loading, error } = useAppSelector((state) => state.products);
  const [searchTerm, setSearchTerm] = useState('');
  const [deletingId, setDeletingId] = useState<string | null>(null);

  useEffect(() => {
    dispatch(fetchProductsThunk() as any);
  }, [dispatch]);

  const filteredProducts = products.filter(p => 
    p.name.toLowerCase().includes(searchTerm.toLowerCase()) || 
    p.category.toLowerCase().includes(searchTerm.toLowerCase())
  );

  const handleDelete = async (id: string) => {
    if (window.confirm('Are you sure you want to delete this product?')) {
      setDeletingId(id);
      await dispatch(deleteProductThunk(id) as any);
      setDeletingId(null);
    }
  };

  return (
    <div>
      <div style={{ display: 'flex', justifyContent: 'space-between', alignItems: 'center', marginBottom: '1.5rem' }}>
        <h1 className="page-title" style={{ marginBottom: 0 }}>Products</h1>
        <Link to="/add-product" className="btn btn-primary" style={{ textDecoration: 'none' }}>
          <Plus size={18} />
          Add Product
        </Link>
      </div>

      <div className="card glass">
        <div style={{ display: 'flex', marginBottom: '1.5rem', position: 'relative' }}>
          <div style={{ position: 'absolute', left: '12px', top: '50%', transform: 'translateY(-50%)', color: 'var(--text-muted)' }}>
            <Search size={18} />
          </div>
          <input 
            type="text" 
            placeholder="Search products..." 
            className="form-input"
            style={{ paddingLeft: '2.5rem', maxWidth: '300px' }}
            value={searchTerm}
            onChange={(e) => setSearchTerm(e.target.value)}
          />
        </div>

        {loading ? (
          <div style={{ textAlign: 'center', padding: '3rem', color: 'var(--text-muted)' }}>
            Loading products...
          </div>
        ) : error ? (
          <div style={{ backgroundColor: 'rgba(239, 68, 68, 0.1)', color: 'var(--danger)', padding: '1rem', borderRadius: '6px' }}>
            {error}
          </div>
        ) : filteredProducts.length === 0 ? (
          <div style={{ textAlign: 'center', padding: '3rem', color: 'var(--text-muted)' }}>
            <Package size={48} style={{ margin: '0 auto 1rem', opacity: 0.5 }} />
            <p>No products found</p>
          </div>
        ) : (
          <div style={{ overflowX: 'auto' }}>
            <table style={{ width: '100%', borderCollapse: 'collapse', textAlign: 'left' }}>
              <thead>
                <tr style={{ borderBottom: '2px solid var(--border-color)' }}>
                  <th style={{ padding: '1rem', color: 'var(--text-muted)', fontWeight: '600' }}>Product</th>
                  <th style={{ padding: '1rem', color: 'var(--text-muted)', fontWeight: '600' }}>Category</th>
                  <th style={{ padding: '1rem', color: 'var(--text-muted)', fontWeight: '600' }}>Price</th>
                  <th style={{ padding: '1rem', color: 'var(--text-muted)', fontWeight: '600' }}>Stock</th>
                  <th style={{ padding: '1rem', color: 'var(--text-muted)', fontWeight: '600', textAlign: 'right' }}>Actions</th>
                </tr>
              </thead>
              <tbody>
                {filteredProducts.map(product => (
                  <tr key={product._id} style={{ borderBottom: '1px solid var(--border-color)', transition: 'background-color 0.2s' }} onMouseOver={(e) => e.currentTarget.style.backgroundColor = 'rgba(0,0,0,0.02)'} onMouseOut={(e) => e.currentTarget.style.backgroundColor = 'transparent'}>
                    <td style={{ padding: '1rem' }}>
                      <div style={{ display: 'flex', alignItems: 'center', gap: '1rem' }}>
                        <div style={{ width: '40px', height: '40px', borderRadius: '6px', backgroundColor: 'var(--bg-color)', overflow: 'hidden', display: 'flex', alignItems: 'center', justifyContent: 'center' }}>
                          {product.images && product.images.length > 0 ? (
                             <img src={product.images[0]} alt={product.name} style={{ width: '100%', height: '100%', objectFit: 'cover' }} />
                          ) : (
                            <Package size={20} color="var(--text-muted)" />
                          )}
                        </div>
                        <span style={{ fontWeight: '500' }}>{product.name}</span>
                      </div>
                    </td>
                    <td style={{ padding: '1rem' }}>
                      <span style={{ backgroundColor: 'var(--bg-color)', padding: '0.25rem 0.75rem', borderRadius: '9999px', fontSize: '0.875rem' }}>
                        {product.category}
                      </span>
                    </td>
                    <td style={{ padding: '1rem', fontWeight: '500' }}>${product.price.toFixed(2)}</td>
                    <td style={{ padding: '1rem' }}>
                      <span style={{ color: product.stock > 10 ? 'var(--success)' : product.stock > 0 ? '#f59e0b' : 'var(--danger)', fontWeight: '500' }}>
                        {product.stock > 0 ? `${product.stock} in stock` : 'Out of stock'}
                      </span>
                    </td>
                    <td style={{ padding: '1rem', textAlign: 'right' }}>
                      <div style={{ display: 'flex', justifyContent: 'flex-end', gap: '0.5rem' }}>
                        <Link to={`/edit-product/${product._id}`} className="btn" style={{ padding: '0.5rem', backgroundColor: 'var(--bg-color)', color: 'var(--primary-color)', border: '1px solid var(--border-color)' }}>
                          <Edit size={16} />
                        </Link>
                        <button 
                          onClick={() => handleDelete(product._id)} 
                          disabled={deletingId === product._id}
                          className="btn" 
                          style={{ padding: '0.5rem', backgroundColor: 'var(--bg-color)', color: 'var(--danger)', border: '1px solid var(--border-color)', opacity: deletingId === product._id ? 0.5 : 1 }}
                        >
                          {deletingId === product._id ? <Loader2 size={16} className="spinner" /> : <Trash2 size={16} />}
                        </button>
                      </div>
                    </td>
                  </tr>
                ))}
              </tbody>
            </table>
          </div>
        )}
      </div>
    </div>
  );
};

export default ProductsList;
