import React, { useEffect, useState } from 'react';
import TextField from '@mui/material/TextField';
import Button from '@mui/material/Button';
import Alert from '@mui/material/Alert';
import AddCircleOutlineRoundedIcon from '@mui/icons-material/AddCircleOutlineRounded';
import EditOutlinedIcon from '@mui/icons-material/EditOutlined';
import DeleteOutlineRoundedIcon from '@mui/icons-material/DeleteOutlineRounded';
import { API } from '../global';

const emptyProduct = {
  name: '',
  quantitydisplay: '',
  price: '',
  pic: '',
  rating: '',
  category: '',
  type: '',
  qty: '',
  offer: '',
  description: '',
};

const fields = [
  { key: 'name', label: 'Name' },
  { key: 'type', label: 'Category / type' },
  { key: 'price', label: 'Price (₹)', type: 'number' },
  { key: 'quantitydisplay', label: 'Display quantity (e.g. 2 pc)' },
  { key: 'rating', label: 'Rating', type: 'number' },
  { key: 'offer', label: 'Offer text' },
  { key: 'pic', label: 'Picture URL', span: true },
  { key: 'category', label: 'Diet icon URL', span: true },
];

const jsonHeaders = { 'Content-Type': 'application/json', Accept: 'application/json' };

function ProductFields({ value, onChange, includeQty = false }) {
  const set = (key) => (e) => onChange({ ...value, [key]: e.target.value });
  return (
    <div className="form-grid">
      {fields.map((f) => (
        <TextField key={f.key} label={f.label} type={f.type || 'text'} value={value[f.key]} onChange={set(f.key)} className={f.span ? 'span-2' : ''} />
      ))}
      {includeQty && <TextField label="Quantity" type="number" value={value.qty} onChange={set('qty')} />}
      <TextField label="Description" value={value.description} onChange={set('description')} multiline minRows={3} className="span-2" />
    </div>
  );
}

const toPayload = (p) => ({
  name: p.name,
  quantitydisplay: p.quantitydisplay,
  price: parseInt(p.price),
  pic: p.pic,
  rating: parseInt(p.rating),
  category: p.category,
  type: p.type,
  qty: parseInt(p.qty) || 0,
  offer: p.offer,
  description: p.description,
});

function useFlash() {
  const [flash, setFlash] = useState(null);
  useEffect(() => {
    if (!flash) return undefined;
    const t = setTimeout(() => setFlash(null), 3500);
    return () => clearTimeout(t);
  }, [flash]);
  return [flash, setFlash];
}

function AddandRemove() {
  const [addId, setAddId] = useState('');
  const [newProduct, setNewProduct] = useState(emptyProduct);
  const [addFlash, setAddFlash] = useFlash();

  const [editId, setEditId] = useState('');
  const [editProduct, setEditProduct] = useState(emptyProduct);
  const [editLoaded, setEditLoaded] = useState(false);
  const [editFlash, setEditFlash] = useFlash();

  const [removeId, setRemoveId] = useState('');
  const [removeFlash, setRemoveFlash] = useFlash();

  async function addProduct(e) {
    e.preventDefault();
    if (!addId) return setAddFlash({ ok: false, text: 'Please enter an id' });
    // Refuse to overwrite an existing product id.
    const existing = await fetch(`${API}/desserts/${addId}`)
      .then((r) => r.json())
      .catch(() => null);
    if (existing && existing.id != null) {
      return setAddFlash({ ok: false, text: `A product with id ${addId} already exists` });
    }
    fetch(`${API}/desserts`, {
      method: 'POST',
      body: JSON.stringify([{ id: parseInt(addId), ...toPayload(newProduct) }]),
      headers: jsonHeaders,
    })
      .then((r) => r.json())
      .then((d) => {
        if (d.acknowledged) {
          setAddFlash({ ok: true, text: 'Product added successfully' });
          setAddId('');
          setNewProduct(emptyProduct);
        } else setAddFlash({ ok: false, text: 'Could not add product' });
      })
      .catch(() => setAddFlash({ ok: false, text: 'Network error' }));
  }

  function getProduct(e) {
    e.preventDefault();
    if (!editId) return;
    fetch(`${API}/desserts/${editId}`)
      .then((r) => r.json())
      .then((val) => {
        if (!val || val.id == null) {
          setEditLoaded(false);
          return setEditFlash({ ok: false, text: "Product doesn't exist" });
        }
        setEditProduct({
          ...emptyProduct,
          ...Object.fromEntries(Object.keys(emptyProduct).map((k) => [k, val[k] ?? ''])),
        });
        setEditLoaded(true);
      })
      .catch(() => setEditFlash({ ok: false, text: 'Network error' }));
  }

  function saveEdit(e) {
    e.preventDefault();
    fetch(`${API}/desserts/${parseInt(editId)}`, {
      method: 'PUT',
      body: JSON.stringify(toPayload(editProduct)),
      headers: jsonHeaders,
    })
      .then((r) => r.json())
      .then((d) => {
        if (d.acknowledged) {
          setEditFlash({ ok: true, text: 'Product details updated' });
          setEditLoaded(false);
          setEditId('');
          setEditProduct(emptyProduct);
        } else setEditFlash({ ok: false, text: "Product doesn't exist" });
      })
      .catch(() => setEditFlash({ ok: false, text: 'Network error' }));
  }

  function removeProduct(e) {
    e.preventDefault();
    if (!removeId) return;
    if (!window.confirm(`Delete product ${removeId}? This cannot be undone.`)) return;
    fetch(`${API}/desserts/${removeId}`, { method: 'DELETE' })
      .then((r) => r.json())
      .then((res) => {
        if (res.acknowledged && res.deletedCount !== 0) {
          setRemoveFlash({ ok: true, text: 'Product deleted' });
          setRemoveId('');
        } else setRemoveFlash({ ok: false, text: "Product doesn't exist" });
      })
      .catch(() => setRemoveFlash({ ok: false, text: 'Network error' }));
  }

  const Flash = ({ flash }) =>
    flash ? (
      <Alert severity={flash.ok ? 'success' : 'error'} className="mt">
        {flash.text}
      </Alert>
    ) : null;

  return (
    <div className="page container">
      <div className="page-head">
        <div>
          <h1 className="page-title">Product management</h1>
          <p className="muted">Add, edit or remove desserts from the menu.</p>
        </div>
      </div>

      <div className="admin-grid">
        <form className="surface-card pad admin-add" onSubmit={addProduct}>
          <h2 className="step-title">
            <AddCircleOutlineRoundedIcon /> Add product
          </h2>
          <TextField label="Id" type="number" value={addId} onChange={(e) => setAddId(e.target.value)} className="mb" />
          <ProductFields value={newProduct} onChange={setNewProduct} includeQty />
          <div className="form-actions">
            <Button type="submit" variant="contained" color="success">
              Add product
            </Button>
          </div>
          <Flash flash={addFlash} />
        </form>

        <div className="admin-side">
          <section className="surface-card pad">
            <h2 className="step-title">
              <EditOutlinedIcon /> Edit product
            </h2>
            <form className="inline-form" onSubmit={getProduct}>
              <TextField label="Product id" type="number" value={editId} onChange={(e) => setEditId(e.target.value)} />
              <Button type="submit" variant="outlined">
                Load
              </Button>
            </form>
            {editLoaded && (
              <form onSubmit={saveEdit} className="mt">
                <ProductFields value={editProduct} onChange={setEditProduct} />
                <div className="form-actions">
                  <Button type="submit" variant="contained">
                    Save changes
                  </Button>
                </div>
              </form>
            )}
            <Flash flash={editFlash} />
          </section>

          <form className="surface-card pad" onSubmit={removeProduct}>
            <h2 className="step-title">
              <DeleteOutlineRoundedIcon /> Remove product
            </h2>
            <div className="inline-form">
              <TextField label="Product id" type="number" value={removeId} onChange={(e) => setRemoveId(e.target.value)} />
              <Button type="submit" variant="contained" color="error">
                Remove
              </Button>
            </div>
            <Flash flash={removeFlash} />
          </form>
        </div>
      </div>
    </div>
  );
}

export default AddandRemove;
