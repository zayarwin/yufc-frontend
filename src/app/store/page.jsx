"use client";

import { useState, useEffect } from 'react';
import { ShoppingCart } from '@phosphor-icons/react';
import { useStaff } from '../../context/StaffAuthContext';
import ModalWrapper, { FormField, TextInput, StaffCardControls, AddButton, ImageUpload } from '../../components/StaffUI';

const API = process.env.NEXT_PUBLIC_API_BASE;

const DEFAULTS = [
  { id: 'default-1', name: 'Home Jersey 25/26', price: '45,000 MMK', imageUrl: '' },
  { id: 'default-2', name: 'Away Kit 25/26', price: '45,000 MMK', imageUrl: '' },
  { id: 'default-3', name: 'Staff Polo Shirt', price: '8,500 MMK', imageUrl: '' },
  { id: 'default-4', name: 'Training Jacket', price: '35,000 MMK', imageUrl: '' },
  { id: 'default-5', name: 'YUFC Scarf', price: '12,000 MMK', imageUrl: '' },
];

const emptyForm = { name: '', price: '', imageUrl: '' };

export default function StorePage() {
  const { isStaff } = useStaff();
  const [products, setProducts] = useState(DEFAULTS);
  const [modal, setModal] = useState(null);
  const [form, setForm] = useState(emptyForm);

  useEffect(() => {
    fetch(`${API}/products`)
      .then(r => r.json())
      .then(data => { if (data.length > 0) setProducts(data); })
      .catch(() => {});
  }, []);

  const f = (key) => (val) => setForm(prev => ({ ...prev, [key]: val }));

  const openAdd = () => { setForm(emptyForm); setModal({ mode: 'add' }); };
  const openEdit = (p) => { setForm({ name: p.name, price: p.price, imageUrl: p.imageUrl || '' }); setModal({ mode: 'edit', id: p.id }); };

  const handleSave = async () => {
    const isDefault = modal.mode === 'edit' && String(modal.id).startsWith('d');
    if (modal.mode === 'add' || isDefault) {
      const res = await fetch(`${API}/products`, { method: 'POST', headers: { 'Content-Type': 'application/json' }, body: JSON.stringify(form) });
      const created = await res.json();
      setProducts(prev => isDefault ? prev.map(p => p.id === modal.id ? created : p) : [...prev, created]);
    } else {
      const res = await fetch(`${API}/products/${modal.id}`, { method: 'PUT', headers: { 'Content-Type': 'application/json' }, body: JSON.stringify(form) });
      const updated = await res.json();
      setProducts(prev => prev.map(p => p.id === modal.id ? updated : p));
    }
    setModal(null);
  };

  const handleDelete = async (id) => {
    if (!confirm('Remove this product?')) return;
    await fetch(`${API}/products/${id}`, { method: 'DELETE' });
    setProducts(prev => prev.filter(p => p.id !== id));
  };

  return (
    <div className="container animate-fade-in" style={{ padding: '4rem 2rem' }}>
      <div style={{ display: 'flex', justifyContent: 'space-between', alignItems: 'flex-end', marginBottom: '0.5rem', flexWrap: 'wrap', gap: '1rem' }}>
        <div>
          <h1 className="page-title">YUFC <span className="text-gradient">Megastore</span></h1>
          <p className="page-subtitle">Official kits, training wear, and accessories.</p>
        </div>
        {isStaff && <AddButton onClick={openAdd} label="Add Product" />}
      </div>

      <div style={{ display: 'grid', gridTemplateColumns: 'repeat(auto-fill, minmax(280px, 1fr))', gap: '2rem', marginTop: '2rem' }}>
        {products.map(product => (
          <div key={product.id} className="card-glass" style={{ padding: '2rem', textAlign: 'center' }}>
            <div style={{ width: '100%', height: '200px', backgroundColor: 'var(--yufc-card)', borderRadius: '0.5rem', display: 'flex', alignItems: 'center', justifyContent: 'center', marginBottom: '1.5rem', overflow: 'hidden' }}>
              {product.imageUrl
                ? <img src={product.imageUrl} alt={product.name} style={{ width: '100%', height: '100%', objectFit: 'cover', borderRadius: '0.5rem' }} />
                : <span style={{ fontSize: '4rem' }}>👕</span>}
            </div>
            <h3 style={{ fontSize: '1.25rem', fontWeight: 'bold', marginBottom: '0.5rem' }}>{product.name}</h3>
            <p className="text-gradient" style={{ fontWeight: 'bold', fontSize: '1.25rem', marginBottom: '1.5rem', WebkitTextFillColor: 'transparent' }}>{product.price}</p>
            <div style={{ display: 'flex', gap: '0.5rem', justifyContent: 'center', flexWrap: 'wrap' }}>
              <button className="btn-outline" style={{ display: 'flex', alignItems: 'center', gap: '8px' }}>
                Add to Cart <ShoppingCart weight="bold" />
              </button>
              {isStaff && <StaffCardControls onEdit={() => openEdit(product)} onDelete={() => handleDelete(product.id)} />}
            </div>
          </div>
        ))}
      </div>

      {modal && (
        <ModalWrapper title={modal.mode === 'add' ? 'Add Product' : 'Edit Product'} onClose={() => setModal(null)} onSave={handleSave}>
          <FormField label="Product Name"><TextInput value={form.name} onChange={f('name')} placeholder="e.g. Home Jersey 26/27" /></FormField>
          <FormField label="Price"><TextInput value={form.price} onChange={f('price')} placeholder="e.g. 45,000 MMK" /></FormField>
          <FormField label="Image"><ImageUpload value={form.imageUrl} onChange={f('imageUrl')} /></FormField>
        </ModalWrapper>
      )}
    </div>
  );
}

