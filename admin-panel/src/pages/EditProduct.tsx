import React, { useState, useEffect } from 'react';
import { useNavigate, Link, useParams } from 'react-router-dom';
import { 
  ArrowLeft, Save, Loader2, X, ImagePlus, 
  Type, AlignLeft, DollarSign, Percent, 
  Box, Tags, Layers, Bookmark, Upload, List, Plus
} from 'lucide-react';
import { useAppDispatch, useAppSelector } from '../redux/hooks';
import { updateProductThunk } from '../redux/thunks/productThunks';
import { setProductsError } from '../redux/slices/productSlice';

const EditProduct: React.FC = () => {
  const { id } = useParams<{ id: string }>();
  const navigate = useNavigate();
  const dispatch = useAppDispatch();
  const { loading, error } = useAppSelector((state) => state.products);
  
  const [imageUrlInput, setImageUrlInput] = useState('');
  const [imageFiles, setImageFiles] = useState<{file: File, preview: string}[]>([]);
  const [specs, setSpecs] = useState([{ key: '', value: '' }]);

  const [formData, setFormData] = useState({
    name: '',
    description: '',
    price: '',
    discountPrice: '',
    category: '',
    brand: '',
    stock: '',
    images: [] as string[],
    tags: ''
  });

  const handleChange = (e: React.ChangeEvent<HTMLInputElement | HTMLTextAreaElement | HTMLSelectElement>) => {
    const { name, value } = e.target;
    setFormData(prev => ({ ...prev, [name]: value }));
  };

  const { products } = useAppSelector((state) => state.products);

  useEffect(() => {
    const product = products.find(p => p._id === id);
    if (product) {
      setFormData({
        name: product.name || '',
        description: product.description || '',
        price: product.price !== undefined && product.price !== null ? product.price.toString() : '',
        discountPrice: product.discountPrice !== undefined && product.discountPrice !== null ? product.discountPrice.toString() : '',
        category: product.category || '',
        brand: product.brand || '',
        stock: product.stock !== undefined && product.stock !== null ? product.stock.toString() : '0',
        images: Array.isArray(product.images) ? product.images : [],
        tags: Array.isArray(product.tags) ? product.tags.join(', ') : (typeof product.tags === 'string' ? product.tags : '')
      });
      
      const productSpecs = (product as any).specs;
      if (productSpecs && typeof productSpecs === 'object') {
        const specsArr = Object.entries(productSpecs).map(([k, v]) => ({ key: k, value: String(v) }));
        setSpecs(specsArr.length > 0 ? specsArr : [{ key: '', value: '' }]);
      } else {
        setSpecs([{ key: '', value: '' }]);
      }
    } else {
      // If product not in redux (direct link), ideally we should fetch it.
      // For now, if not found, we could redirect back to products.
      if (products.length > 0) {
        navigate('/products');
      }
    }
  }, [id, products, navigate]);

  const addImageUrl = () => {
    if (imageUrlInput.trim() && !formData.images.includes(imageUrlInput.trim())) {
      setFormData(prev => ({
        ...prev,
        images: [...prev.images, imageUrlInput.trim()]
      }));
      setImageUrlInput('');
    }
  };

  const handleKeyDown = (e: React.KeyboardEvent<HTMLInputElement>) => {
    if (e.key === 'Enter') {
      e.preventDefault();
      addImageUrl();
    }
  };

  const handleFileChange = (e: React.ChangeEvent<HTMLInputElement>) => {
    if (e.target.files && e.target.files.length > 0) {
      const newFiles = Array.from(e.target.files).map(file => ({
        file,
        preview: URL.createObjectURL(file)
      }));
      setImageFiles(prev => [...prev, ...newFiles]);
    }
  };

  const removeImageUrl = (index: number) => {
    setFormData(prev => ({
      ...prev,
      images: prev.images.filter((_, i) => i !== index)
    }));
  };

  const removeImageFile = (index: number) => {
    setImageFiles(prev => prev.filter((_, i) => i !== index));
  };

  const handleSpecChange = (index: number, field: 'key' | 'value', val: string) => {
    const newSpecs = [...specs];
    newSpecs[index][field] = val;
    setSpecs(newSpecs);
  };
  const addSpecRow = () => setSpecs([...specs, { key: '', value: '' }]);
  const removeSpecRow = (index: number) => setSpecs(specs.filter((_, i) => i !== index));

  const handleSubmit = async (e: React.FormEvent) => {
    e.preventDefault();
    dispatch(setProductsError(''));

    const tagsString = typeof formData.tags === 'string' ? formData.tags : '';
    const tagsArray = tagsString.split(',').map(tag => tag.trim()).filter(Boolean);

    let payload: any;
    
    // Use FormData to support file uploads
    payload = new FormData();
    payload.append('name', formData.name);
    payload.append('description', formData.description);
    payload.append('price', String(Number(formData.price)));
    payload.append('discountPrice', formData.discountPrice ? String(Number(formData.discountPrice)) : '0');
    payload.append('category', formData.category);
    payload.append('brand', formData.brand);
    payload.append('stock', String(Number(formData.stock)));
    
    // Append tags and string images as JSON arrays so backend can parse them easily
    payload.append('tags', JSON.stringify(tagsArray));
    payload.append('images', JSON.stringify(formData.images));

    const specsObject: Record<string, string> = {};
    specs.forEach(s => {
      if (s.key.trim() && s.value.trim()) {
        specsObject[s.key.trim()] = s.value.trim();
      }
    });
    payload.append('specs', JSON.stringify(specsObject));

    // Append physical files
    imageFiles.forEach(img => {
      payload.append('imageFiles', img.file);
    });

    if (id) {
      const result = await dispatch(updateProductThunk(id, payload) as any);
      if (result.success) {
        navigate('/products');
      }
    }
  };

  return (
    <div style={{ maxWidth: '1200px', margin: '0 auto', paddingBottom: '3rem' }}>
      <div style={{ display: 'flex', justifyContent: 'space-between', alignItems: 'center', marginBottom: '1.5rem' }}>
        <div style={{ display: 'flex', alignItems: 'center', gap: '1rem' }}>
          <Link to="/products" style={{ 
            color: 'var(--text-muted)', 
            textDecoration: 'none', 
            display: 'flex', 
            alignItems: 'center', 
            justifyContent: 'center',
            width: '40px',
            height: '40px',
            borderRadius: '50%',
            backgroundColor: 'var(--bg-color)',
            border: '1px solid var(--border-color)',
            transition: 'all 0.2s' 
          }} 
          onMouseOver={(e) => { e.currentTarget.style.color = 'var(--primary-color)'; e.currentTarget.style.borderColor = 'var(--primary-color)'; }} 
          onMouseOut={(e) => { e.currentTarget.style.color = 'var(--text-muted)'; e.currentTarget.style.borderColor = 'var(--border-color)'; }}>
            <ArrowLeft size={20} />
          </Link>
          <h1 className="page-title" style={{ marginBottom: 0 }}>Edit Product</h1>
        </div>
        
        <div style={{ display: 'flex', gap: '1rem' }}>
          <Link to="/products" className="btn" style={{ backgroundColor: 'transparent', border: '1px solid var(--border-color)', color: 'var(--text-main)', textDecoration: 'none' }}>
            Discard
          </Link>
          <button onClick={handleSubmit} type="button" className="btn btn-primary" disabled={loading}>
            {loading ? <Loader2 size={18} className="animate-spin" /> : <Save size={18} />}
            {loading ? 'Saving...' : 'Update Product'}
          </button>
        </div>
      </div>

      {error && (
        <div style={{ backgroundColor: 'rgba(239, 68, 68, 0.1)', color: 'var(--danger)', padding: '1rem', borderRadius: '8px', marginBottom: '1.5rem', display: 'flex', alignItems: 'center', gap: '0.5rem' }}>
          <X size={20} /> {error}
        </div>
      )}

      <form onSubmit={handleSubmit} id="product-form">
        <div style={{ display: 'grid', gridTemplateColumns: '1fr', gap: '1.5rem' }}>
          {/* Main Layout: 2 Columns on desktop (2/3 and 1/3 ratio) */}
          <div style={{ display: 'grid', gridTemplateColumns: 'repeat(auto-fit, minmax(300px, 1fr))', gap: '1.5rem' }} className="product-layout-grid">
            
            {/* LEFT COLUMN */}
            <div style={{ display: 'flex', flexDirection: 'column', gap: '1.5rem', flex: '2' }}>
              
              {/* Basic Information Card */}
              <div className="card glass">
                <h3 style={{ fontSize: '1.125rem', fontWeight: '600', marginBottom: '1.5rem', display: 'flex', alignItems: 'center', gap: '0.5rem' }}>
                  <Layers size={20} color="var(--primary-color)" /> Basic Information
                </h3>
                
                <div className="form-group">
                  <label className="form-label" htmlFor="name">Product Name *</label>
                  <div style={{ position: 'relative' }}>
                    <div style={{ position: 'absolute', left: '12px', top: '50%', transform: 'translateY(-50%)', color: 'var(--text-muted)' }}>
                      <Type size={18} />
                    </div>
                    <input required type="text" id="name" name="name" className="form-input" style={{ paddingLeft: '2.5rem' }} value={formData.name} onChange={handleChange} placeholder="e.g. Wireless Noise-Cancelling Headphones" />
                  </div>
                </div>

                <div className="form-group">
                  <label className="form-label" htmlFor="description">Description *</label>
                  <div style={{ position: 'relative' }}>
                    <div style={{ position: 'absolute', left: '12px', top: '12px', color: 'var(--text-muted)' }}>
                      <AlignLeft size={18} />
                    </div>
                    <textarea required id="description" name="description" className="form-input" style={{ paddingLeft: '2.5rem', minHeight: '120px' }} value={formData.description} onChange={handleChange} placeholder="Write a detailed description of the product..."></textarea>
                  </div>
                </div>
              </div>

              {/* Specifications Card */}
              <div className="card glass">
                <h3 style={{ fontSize: '1.125rem', fontWeight: '600', marginBottom: '1.5rem', display: 'flex', alignItems: 'center', gap: '0.5rem' }}>
                  <List size={20} color="var(--primary-color)" /> Specifications
                </h3>
                
                <p style={{ fontSize: '0.875rem', color: 'var(--text-muted)', marginBottom: '1rem' }}>
                  Add category-specific details (e.g., Key: "RAM", Value: "12 GB" or Key: "CPU", Value: "Snapdragon").
                </p>

                <div style={{ display: 'flex', flexDirection: 'column', gap: '0.75rem' }}>
                  {specs.map((spec, index) => (
                    <div key={index} style={{ display: 'flex', gap: '0.75rem', alignItems: 'center' }}>
                      <input 
                        type="text" 
                        className="form-input" 
                        style={{ flex: 1 }} 
                        placeholder="Key (e.g. Battery)" 
                        value={spec.key} 
                        onChange={(e) => handleSpecChange(index, 'key', e.target.value)} 
                      />
                      <input 
                        type="text" 
                        className="form-input" 
                        style={{ flex: 2 }} 
                        placeholder="Value (e.g. 5000 mAh)" 
                        value={spec.value} 
                        onChange={(e) => handleSpecChange(index, 'value', e.target.value)} 
                      />
                      <button 
                        type="button" 
                        onClick={() => removeSpecRow(index)} 
                        style={{ background: 'transparent', border: 'none', color: 'var(--danger)', cursor: 'pointer', padding: '0.5rem' }}
                      >
                        <X size={18} />
                      </button>
                    </div>
                  ))}
                  
                  <button 
                    type="button" 
                    onClick={addSpecRow}
                    className="btn"
                    style={{ background: 'transparent', border: '1px dashed var(--primary-color)', color: 'var(--primary-color)', width: '100%', marginTop: '0.5rem', display: 'flex', justifyContent: 'center' }}
                  >
                    <Plus size={18} /> Add Specification
                  </button>
                </div>
              </div>

              {/* Media Card */}
              <div className="card glass">
                <div style={{ display: 'flex', justifyContent: 'space-between', alignItems: 'center', marginBottom: '1.5rem' }}>
                  <h3 style={{ fontSize: '1.125rem', fontWeight: '600', display: 'flex', alignItems: 'center', gap: '0.5rem' }}>
                    <ImagePlus size={20} color="var(--primary-color)" /> Product Media
                  </h3>
                  <span style={{ fontSize: '0.875rem', color: 'var(--text-muted)' }}>
                    {formData.images.length + imageFiles.length} added
                  </span>
                </div>
                
                <div className="form-group">
                  <label className="form-label">Add Image (URL or File)</label>
                  <div style={{ display: 'flex', gap: '0.5rem' }}>
                    <input 
                      type="url" 
                      className="form-input" 
                      value={imageUrlInput} 
                      onChange={(e) => setImageUrlInput(e.target.value)} 
                      onKeyDown={handleKeyDown}
                      placeholder="https://example.com/image.jpg" 
                    />
                    <button type="button" onClick={addImageUrl} className="btn" style={{ backgroundColor: 'var(--bg-color)', border: '1px solid var(--primary-color)', color: 'var(--primary-color)' }}>
                      Add URL
                    </button>
                    
                    <label className="btn btn-primary" style={{ cursor: 'pointer', display: 'flex', alignItems: 'center', gap: '0.25rem' }}>
                      <Upload size={18} />
                      Upload
                      <input 
                        type="file" 
                        multiple 
                        accept="image/*" 
                        onChange={handleFileChange} 
                        style={{ display: 'none' }} 
                      />
                    </label>
                  </div>
                </div>
                
                {/* Image Gallery Grid */}
                <div style={{ 
                  display: 'grid', 
                  gridTemplateColumns: 'repeat(auto-fill, minmax(120px, 1fr))', 
                  gap: '1rem',
                  marginTop: (formData.images.length + imageFiles.length) > 0 ? '1.5rem' : '0' 
                }}>
                  {(formData.images.length + imageFiles.length) === 0 && (
                    <div style={{ gridColumn: '1 / -1', border: '2px dashed var(--border-color)', borderRadius: '8px', padding: '3rem 1rem', textAlign: 'center', color: 'var(--text-muted)' }}>
                      <ImagePlus size={48} style={{ opacity: 0.3, margin: '0 auto 1rem' }} />
                      <p>No images added yet.</p>
                      <p style={{ fontSize: '0.875rem' }}>Enter a URL above to add media.</p>
                    </div>
                  )}

                  {formData.images.map((url, index) => (
                    <div key={index} style={{ position: 'relative', aspectRatio: '1 / 1', borderRadius: '8px', overflow: 'hidden', border: '1px solid var(--border-color)', backgroundColor: 'var(--bg-color)' }} className="image-preview-card">
                      <img src={url} alt={`Preview ${index}`} style={{ width: '100%', height: '100%', objectFit: 'cover' }} />
                      
                      {/* Overlay that appears on hover */}
                      <div style={{ position: 'absolute', inset: 0, backgroundColor: 'rgba(0,0,0,0.4)', opacity: 0, transition: 'opacity 0.2s', display: 'flex', alignItems: 'center', justifyContent: 'center' }} 
                           onMouseOver={(e) => e.currentTarget.style.opacity = '1'} 
                           onMouseOut={(e) => e.currentTarget.style.opacity = '0'}>
                        <button type="button" onClick={() => removeImageUrl(index)} style={{ background: 'var(--danger)', color: 'white', border: 'none', borderRadius: '50%', width: '32px', height: '32px', display: 'flex', alignItems: 'center', justifyContent: 'center', cursor: 'pointer', transition: 'transform 0.2s' }} onMouseOver={(e) => e.currentTarget.style.transform = 'scale(1.1)'} onMouseOut={(e) => e.currentTarget.style.transform = 'scale(1)'}>
                          <X size={16} />
                        </button>
                      </div>
                      
                      {/* Primary Badge for first URL image if no files */}
                      {index === 0 && (
                        <div style={{ position: 'absolute', top: '8px', left: '8px', backgroundColor: 'var(--primary-color)', color: 'white', fontSize: '0.7rem', padding: '0.1rem 0.5rem', borderRadius: '999px', fontWeight: 'bold' }}>
                          URL
                        </div>
                      )}
                    </div>
                  ))}

                  {/* Render Local Files */}
                  {imageFiles.map((imgObj, index) => (
                    <div key={`file-${index}`} style={{ position: 'relative', aspectRatio: '1 / 1', borderRadius: '8px', overflow: 'hidden', border: '2px solid var(--primary-color)', backgroundColor: 'var(--bg-color)' }} className="image-preview-card">
                      <img src={imgObj.preview} alt={`Preview Upload ${index}`} style={{ width: '100%', height: '100%', objectFit: 'cover' }} />
                      
                      <div style={{ position: 'absolute', inset: 0, backgroundColor: 'rgba(0,0,0,0.4)', opacity: 0, transition: 'opacity 0.2s', display: 'flex', alignItems: 'center', justifyContent: 'center' }} 
                           onMouseOver={(e) => e.currentTarget.style.opacity = '1'} 
                           onMouseOut={(e) => e.currentTarget.style.opacity = '0'}>
                        <button type="button" onClick={() => removeImageFile(index)} style={{ background: 'var(--danger)', color: 'white', border: 'none', borderRadius: '50%', width: '32px', height: '32px', display: 'flex', alignItems: 'center', justifyContent: 'center', cursor: 'pointer', transition: 'transform 0.2s' }} onMouseOver={(e) => e.currentTarget.style.transform = 'scale(1.1)'} onMouseOut={(e) => e.currentTarget.style.transform = 'scale(1)'}>
                          <X size={16} />
                        </button>
                      </div>
                      
                      <div style={{ position: 'absolute', top: '8px', left: '8px', backgroundColor: 'var(--success)', color: 'white', fontSize: '0.7rem', padding: '0.1rem 0.5rem', borderRadius: '999px', fontWeight: 'bold' }}>
                        File
                      </div>
                    </div>
                  ))}
                </div>
              </div>
            </div>

            {/* RIGHT COLUMN */}
            <div style={{ display: 'flex', flexDirection: 'column', gap: '1.5rem', flex: '1', minWidth: '300px' }}>
              
              {/* Pricing Card */}
              <div className="card glass">
                <h3 style={{ fontSize: '1.125rem', fontWeight: '600', marginBottom: '1.5rem', display: 'flex', alignItems: 'center', gap: '0.5rem' }}>
                  <DollarSign size={20} color="var(--primary-color)" /> Pricing
                </h3>
                
                <div className="form-group">
                  <label className="form-label" htmlFor="price">Regular Price *</label>
                  <div style={{ position: 'relative' }}>
                    <div style={{ position: 'absolute', left: '12px', top: '50%', transform: 'translateY(-50%)', color: 'var(--text-muted)' }}>
                      <DollarSign size={18} />
                    </div>
                    <input required type="number" step="0.01" min="0" id="price" name="price" className="form-input" style={{ paddingLeft: '2.5rem' }} value={formData.price} onChange={handleChange} placeholder="0.00" />
                  </div>
                </div>
                
                <div className="form-group">
                  <label className="form-label" htmlFor="discountPrice">Discount Price</label>
                  <div style={{ position: 'relative' }}>
                    <div style={{ position: 'absolute', left: '12px', top: '50%', transform: 'translateY(-50%)', color: 'var(--text-muted)' }}>
                      <Percent size={18} />
                    </div>
                    <input type="number" step="0.01" min="0" id="discountPrice" name="discountPrice" className="form-input" style={{ paddingLeft: '2.5rem' }} value={formData.discountPrice} onChange={handleChange} placeholder="0.00" />
                  </div>
                  <p style={{ fontSize: '0.75rem', color: 'var(--text-muted)', marginTop: '0.25rem' }}>Set this if the product is on sale.</p>
                </div>
              </div>

              {/* Inventory & Organization Card */}
              <div className="card glass">
                <h3 style={{ fontSize: '1.125rem', fontWeight: '600', marginBottom: '1.5rem', display: 'flex', alignItems: 'center', gap: '0.5rem' }}>
                  <Box size={20} color="var(--primary-color)" /> Inventory & Organization
                </h3>
                
                <div className="form-group">
                  <label className="form-label" htmlFor="stock">Stock Quantity *</label>
                  <div style={{ position: 'relative' }}>
                    <div style={{ position: 'absolute', left: '12px', top: '50%', transform: 'translateY(-50%)', color: 'var(--text-muted)' }}>
                      <Box size={18} />
                    </div>
                    <input required type="number" min="0" id="stock" name="stock" className="form-input" style={{ paddingLeft: '2.5rem' }} value={formData.stock} onChange={handleChange} placeholder="0" />
                  </div>
                </div>

                <div style={{ display: 'grid', gridTemplateColumns: '1fr 1fr', gap: '1rem' }}>
                  <div className="form-group">
                    <label className="form-label" htmlFor="category">Category *</label>
                    <div style={{ position: 'relative' }}>
                      <div style={{ position: 'absolute', left: '12px', top: '50%', transform: 'translateY(-50%)', color: 'var(--text-muted)' }}>
                        <Bookmark size={18} />
                      </div>
                      <input required type="text" id="category" name="category" className="form-input" style={{ paddingLeft: '2.5rem' }} value={formData.category} onChange={handleChange} placeholder="e.g. Shoes" />
                    </div>
                  </div>
                  
                  <div className="form-group">
                    <label className="form-label" htmlFor="brand">Brand *</label>
                    <input required type="text" id="brand" name="brand" className="form-input" value={formData.brand} onChange={handleChange} placeholder="e.g. Nike" />
                  </div>
                </div>

                <div className="form-group">
                  <label className="form-label" htmlFor="tags">Tags</label>
                  <div style={{ position: 'relative' }}>
                    <div style={{ position: 'absolute', left: '12px', top: '50%', transform: 'translateY(-50%)', color: 'var(--text-muted)' }}>
                      <Tags size={18} />
                    </div>
                    <input type="text" id="tags" name="tags" className="form-input" style={{ paddingLeft: '2.5rem' }} value={formData.tags} onChange={handleChange} placeholder="summer, sale, new (comma separated)" />
                  </div>
                </div>
              </div>
              
            </div>
          </div>
        </div>
      </form>
      
      <style>{`
        .product-layout-grid {
          grid-template-columns: 2fr 1fr !important;
        }
        @media (max-width: 900px) {
          .product-layout-grid {
            grid-template-columns: 1fr !important;
          }
        }
      `}</style>
    </div>
  );
};

export default EditProduct;
