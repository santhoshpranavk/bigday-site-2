import React, { useState, useEffect } from 'react';
import { useNavigate } from 'react-router-dom';
import {
  LayoutDashboard,
  Package,
  ShoppingBag,
  LogOut,
  Plus,
  Edit2,
  Trash2,
  AlertTriangle,
  IndianRupee,
  Flower2,
  X,
  Check,
  Search,
  Filter
} from 'lucide-react';
import { useAuth } from '../context/AuthContext';
import BouquetSVG from '../components/BouquetSVG';
import { formatINR } from '../utils/currency';

const CATEGORIES = [
  'Bridal Bouquet',
  'Bridesmaid Posy',
  'Boutonniere',
  'Venue Centerpiece',
  'Flower Crown',
  'Toss Bouquet'
];

const ORDER_STATUSES = ['New', 'Confirmed', 'Out for Delivery', 'Delivered', 'Cancelled'];

const AdminDashboardPage = () => {
  const { isAuthenticated, token, logout, adminUser, loading: authLoading } = useAuth();
  const navigate = useNavigate();

  const [activeTab, setActiveTab] = useState('dashboard'); // 'dashboard' | 'products' | 'orders'
  const [stats, setStats] = useState({ totalProducts: 0, totalOrders: 0, revenue: 0, lowStockCount: 0 });
  const [products, setProducts] = useState([]);
  const [orders, setOrders] = useState([]);
  const [loadingData, setLoadingData] = useState(false);

  // Modal State for Product Create / Edit
  const [isProductModalOpen, setIsProductModalOpen] = useState(false);
  const [editingProduct, setEditingProduct] = useState(null);
  const [productForm, setProductForm] = useState({
    name: '',
    category: 'Bridal Bouquet',
    price: '',
    mrp: '',
    primaryColor: '#9C5C68',
    secondaryColor: '#B08D57',
    stock: true,
    badge: '',
    description: ''
  });
  const [formError, setFormError] = useState(null);

  // Redirect if not authenticated
  useEffect(() => {
    if (!authLoading && !isAuthenticated) {
      navigate('/admin');
    }
  }, [authLoading, isAuthenticated, navigate]);

  useEffect(() => {
    if (token) {
      fetchStats();
      fetchProducts();
      fetchOrders();
    }
  }, [token]);

  const fetchStats = async () => {
    try {
      const res = await fetch('/api/admin/stats', {
        headers: { Authorization: `Bearer ${token}` }
      });
      if (res.ok) {
        const data = await res.json();
        setStats(data);
      }
    } catch (err) {
      console.error('Error fetching stats:', err);
    }
  };

  const fetchProducts = async () => {
    setLoadingData(true);
    try {
      const res = await fetch('/api/products');
      if (res.ok) {
        const data = await res.json();
        setProducts(data);
      }
    } catch (err) {
      console.error('Error fetching products:', err);
    } finally {
      setLoadingData(false);
    }
  };

  const fetchOrders = async () => {
    try {
      const res = await fetch('/api/admin/orders', {
        headers: { Authorization: `Bearer ${token}` }
      });
      if (res.ok) {
        const data = await res.json();
        setOrders(data);
      }
    } catch (err) {
      console.error('Error fetching orders:', err);
    }
  };

  // Open modal for new product
  const handleOpenNewProductModal = () => {
    setEditingProduct(null);
    setProductForm({
      name: '',
      category: 'Bridal Bouquet',
      price: '',
      mrp: '',
      primaryColor: '#9C5C68',
      secondaryColor: '#B08D57',
      stock: true,
      badge: '',
      description: ''
    });
    setFormError(null);
    setIsProductModalOpen(true);
  };

  // Open modal for editing product
  const handleOpenEditProductModal = (product) => {
    setEditingProduct(product);
    setProductForm({
      name: product.name,
      category: product.category,
      price: product.price,
      mrp: product.mrp || '',
      primaryColor: product.colors[0] || '#9C5C68',
      secondaryColor: product.colors[1] || '#B08D57',
      stock: product.stock,
      badge: product.badge || '',
      description: product.description || ''
    });
    setFormError(null);
    setIsProductModalOpen(true);
  };

  // Product Save (Create or Update)
  const handleSaveProduct = async (e) => {
    e.preventDefault();
    setFormError(null);

    if (!productForm.name || !productForm.price) {
      setFormError('Product name and price are required.');
      return;
    }

    const payload = {
      name: productForm.name,
      category: productForm.category,
      price: parseInt(productForm.price, 10),
      mrp: productForm.mrp ? parseInt(productForm.mrp, 10) : null,
      colors: [productForm.primaryColor, productForm.secondaryColor],
      stock: Boolean(productForm.stock),
      badge: productForm.badge || null,
      description: productForm.description
    };

    try {
      const url = editingProduct
        ? `/api/admin/products/${editingProduct._id}`
        : '/api/admin/products';
      const method = editingProduct ? 'PUT' : 'POST';

      const res = await fetch(url, {
        method,
        headers: {
          'Content-Type': 'application/json',
          Authorization: `Bearer ${token}`
        },
        body: JSON.stringify(payload)
      });

      const data = await res.json();
      if (!res.ok) {
        throw new Error(data.error || 'Failed to save product.');
      }

      setIsProductModalOpen(false);
      fetchProducts();
      fetchStats();
    } catch (err) {
      setFormError(err.message);
    }
  };

  // Delete product
  const handleDeleteProduct = async (id, name) => {
    if (!window.confirm(`Are you sure you want to delete "${name}"?`)) return;

    try {
      const res = await fetch(`/api/admin/products/${id}`, {
        method: 'DELETE',
        headers: { Authorization: `Bearer ${token}` }
      });
      if (res.ok) {
        fetchProducts();
        fetchStats();
      }
    } catch (err) {
      console.error('Error deleting product:', err);
    }
  };

  // Update order status
  const handleOrderStatusChange = async (orderId, newStatus) => {
    try {
      const res = await fetch(`/api/admin/orders/${orderId}/status`, {
        method: 'PATCH',
        headers: {
          'Content-Type': 'application/json',
          Authorization: `Bearer ${token}`
        },
        body: JSON.stringify({ status: newStatus })
      });

      if (res.ok) {
        fetchOrders();
        fetchStats();
      }
    } catch (err) {
      console.error('Error updating order status:', err);
    }
  };

  if (authLoading) return <div className="admin-loading">Verifying Admin Session...</div>;

  return (
    <div className="admin-layout">
      {/* LEFT SIDEBAR */}
      <aside className="admin-sidebar">
        <div className="sidebar-logo">
          <div className="sidebar-logo-icon">
            <Flower2 size={20} color="#FAF6ED" />
          </div>
          <div>
            <span className="sidebar-title">BigDay</span>
            <span className="sidebar-sub">MANAGEMENT</span>
          </div>
        </div>

        <nav className="sidebar-nav">
          <button
            className={`nav-item ${activeTab === 'dashboard' ? 'active' : ''}`}
            onClick={() => setActiveTab('dashboard')}
          >
            <LayoutDashboard size={18} />
            <span>Dashboard</span>
          </button>

          <button
            className={`nav-item ${activeTab === 'products' ? 'active' : ''}`}
            onClick={() => setActiveTab('products')}
          >
            <Package size={18} />
            <span>Products Catalog ({stats.totalProducts})</span>
          </button>

          <button
            className={`nav-item ${activeTab === 'orders' ? 'active' : ''}`}
            onClick={() => setActiveTab('orders')}
          >
            <ShoppingBag size={18} />
            <span>Customer Orders ({stats.totalOrders})</span>
          </button>
        </nav>

        <div className="sidebar-footer">
          <span className="logged-user">Admin: {adminUser}</span>
          <button className="logout-btn" onClick={logout}>
            <LogOut size={15} />
            <span>Sign Out</span>
          </button>
        </div>
      </aside>

      {/* RIGHT MAIN CONTENT */}
      <main className="admin-main">
        {/* Top bar header */}
        <header className="main-header">
          <div>
            <span className="eyebrow" style={{ color: '#B08D57' }}>ADMIN CONTROL PANEL</span>
            <h1 className="header-title">
              {activeTab === 'dashboard' && 'Dashboard Overview'}
              {activeTab === 'products' && 'Manage Flower Products'}
              {activeTab === 'orders' && 'Customer Orders & Fulfillment'}
            </h1>
          </div>

          {activeTab === 'products' && (
            <button className="btn-primary" onClick={handleOpenNewProductModal}>
              <Plus size={16} />
              <span>Add New Product</span>
            </button>
          )}
        </header>

        {/* DASHBOARD TAB */}
        {activeTab === 'dashboard' && (
          <div className="dashboard-content">
            {/* 4 Stat Cards */}
            <div className="stat-cards-grid">
              <div className="stat-card deckled-card">
                <div className="stat-icon-wrapper" style={{ background: 'rgba(46, 64, 52, 0.1)' }}>
                  <Package size={22} color="#2E4034" />
                </div>
                <div>
                  <span className="stat-label">TOTAL PRODUCTS</span>
                  <h3 className="stat-number">{stats.totalProducts}</h3>
                  <span className="stat-sub">Active in catalog</span>
                </div>
              </div>

              <div className="stat-card deckled-card">
                <div className="stat-icon-wrapper" style={{ background: 'rgba(156, 92, 104, 0.1)' }}>
                  <ShoppingBag size={22} color="#9C5C68" />
                </div>
                <div>
                  <span className="stat-label">TOTAL ORDERS</span>
                  <h3 className="stat-number">{stats.totalOrders}</h3>
                  <span className="stat-sub">Placed by customers</span>
                </div>
              </div>

              <div className="stat-card deckled-card">
                <div className="stat-icon-wrapper" style={{ background: 'rgba(176, 141, 87, 0.1)' }}>
                  <IndianRupee size={22} color="#B08D57" />
                </div>
                <div>
                  <span className="stat-label">TOTAL REVENUE</span>
                  <h3 className="stat-number">{formatINR(stats.revenue)}</h3>
                  <span className="stat-sub">In whole Indian Rupees</span>
                </div>
              </div>

              <div className="stat-card deckled-card">
                <div className="stat-icon-wrapper" style={{ background: 'rgba(214, 69, 80, 0.1)' }}>
                  <AlertTriangle size={22} color="#D64550" />
                </div>
                <div>
                  <span className="stat-label">OUT OF STOCK</span>
                  <h3 className="stat-number">{stats.lowStockCount}</h3>
                  <span className="stat-sub">Items requiring restock</span>
                </div>
              </div>
            </div>

            {/* Quick Actions & Recent Orders Preview */}
            <div className="dashboard-sections-grid">
              <div className="recent-orders-card deckled-card">
                <div className="card-header-flex">
                  <h3>Recent Customer Orders</h3>
                  <button className="text-btn" onClick={() => setActiveTab('orders')}>
                    View All →
                  </button>
                </div>
                {orders.length === 0 ? (
                  <p className="empty-text">No orders placed yet.</p>
                ) : (
                  <table className="mini-table">
                    <thead>
                      <tr>
                        <th>Order ID</th>
                        <th>Customer</th>
                        <th>Amount</th>
                        <th>Status</th>
                      </tr>
                    </thead>
                    <tbody>
                      {orders.slice(0, 5).map((o) => (
                        <tr key={o._id}>
                          <td className="mono-text">{o.orderId}</td>
                          <td>{o.customerName}</td>
                          <td className="price-text">{formatINR(o.total)}</td>
                          <td>
                            <span className={`status-pill status-${o.status.toLowerCase().replace(/\s+/g, '-')}`}>
                              {o.status}
                            </span>
                          </td>
                        </tr>
                      ))}
                    </tbody>
                  </table>
                )}
              </div>
            </div>
          </div>
        )}

        {/* PRODUCTS TAB */}
        {activeTab === 'products' && (
          <div className="products-content">
            <div className="table-card deckled-card">
              <table className="admin-table">
                <thead>
                  <tr>
                    <th>Art Preview</th>
                    <th>Product Name</th>
                    <th>Category</th>
                    <th>Price (INR)</th>
                    <th>Stock Status</th>
                    <th>Badge</th>
                    <th style={{ textAlign: 'right' }}>Actions</th>
                  </tr>
                </thead>
                <tbody>
                  {products.map((p, idx) => (
                    <tr key={p._id}>
                      <td>
                        <div className="table-art-thumb">
                          <BouquetSVG colors={p.colors} size={42} />
                        </div>
                      </td>
                      <td>
                        <div className="product-table-name">
                          <strong>{p.name}</strong>
                          <span className="mono-sub">No. {String(idx + 1).padStart(3, '0')}</span>
                        </div>
                      </td>
                      <td>
                        <span className="cat-chip">{p.category}</span>
                      </td>
                      <td>
                        <span className="table-price">{formatINR(p.price)}</span>
                        {p.mrp && <span className="table-mrp"> ({formatINR(p.mrp)})</span>}
                      </td>
                      <td>
                        <span className={`stock-badge ${p.stock ? 'in-stock' : 'out-stock'}`}>
                          {p.stock ? 'In Stock' : 'Out of Stock'}
                        </span>
                      </td>
                      <td>{p.badge ? <span className="badge-pill">{p.badge}</span> : '—'}</td>
                      <td style={{ textAlign: 'right' }}>
                        <div className="action-buttons">
                          <button
                            className="icon-action-btn edit"
                            onClick={() => handleOpenEditProductModal(p)}
                            title="Edit product"
                          >
                            <Edit2 size={15} />
                          </button>
                          <button
                            className="icon-action-btn delete"
                            onClick={() => handleDeleteProduct(p._id, p.name)}
                            title="Delete product"
                          >
                            <Trash2 size={15} />
                          </button>
                        </div>
                      </td>
                    </tr>
                  ))}
                </tbody>
              </table>
            </div>
          </div>
        )}

        {/* ORDERS TAB */}
        {activeTab === 'orders' && (
          <div className="orders-content">
            <div className="table-card deckled-card">
              <table className="admin-table">
                <thead>
                  <tr>
                    <th>Order ID</th>
                    <th>Customer Details</th>
                    <th>Delivery Info</th>
                    <th>Items Ordered</th>
                    <th>Total (INR)</th>
                    <th>Fulfillment Status</th>
                  </tr>
                </thead>
                <tbody>
                  {orders.map((o) => (
                    <tr key={o._id}>
                      <td>
                        <span className="mono-text bold-id">{o.orderId}</span>
                        <div className="date-sub">
                          {new Date(o.placedAt).toLocaleDateString('en-IN', {
                            day: 'numeric',
                            month: 'short',
                            year: 'numeric'
                          })}
                        </div>
                      </td>
                      <td>
                        <div className="customer-info-cell">
                          <strong>{o.customerName}</strong>
                          <span>📞 {o.phone}</span>
                        </div>
                      </td>
                      <td>
                        <div className="delivery-info-cell">
                          <span>📅 {o.deliveryDate}</span>
                          <span>📍 {o.address}, {o.city}</span>
                        </div>
                      </td>
                      <td>
                        <div className="items-summary-cell">
                          <strong>{o.items.length} item(s)</strong>
                          <ul>
                            {o.items.map((it, i) => (
                              <li key={i}>
                                {it.qty}x {it.name}
                              </li>
                            ))}
                          </ul>
                        </div>
                      </td>
                      <td>
                        <span className="table-price">{formatINR(o.total)}</span>
                      </td>
                      <td>
                        <select
                          className={`status-select status-${o.status.toLowerCase().replace(/\s+/g, '-')}`}
                          value={o.status}
                          onChange={(e) => handleOrderStatusChange(o._id, e.target.value)}
                        >
                          {ORDER_STATUSES.map((st) => (
                            <option key={st} value={st}>
                              {st}
                            </option>
                          ))}
                        </select>
                      </td>
                    </tr>
                  ))}
                </tbody>
              </table>
            </div>
          </div>
        )}
      </main>

      {/* PRODUCT CREATE / EDIT MODAL FORM */}
      {isProductModalOpen && (
        <div className="modal-overlay">
          <div className="modal-backdrop" onClick={() => setIsProductModalOpen(false)} />
          <div className="modal-card product-form-modal deckled-card">
            <button className="modal-close" onClick={() => setIsProductModalOpen(false)}>
              <X size={20} />
            </button>

            <div className="modal-header-text">
              <span className="eyebrow">{editingProduct ? 'EDIT PRODUCT' : 'NEW SPECIMEN'}</span>
              <h2>{editingProduct ? 'Update Product' : 'Add New Flower Product'}</h2>
            </div>

            {formError && <div className="error-alert">{formError}</div>}

            <form onSubmit={handleSaveProduct} className="product-form">
              <div className="form-group">
                <label>Product Name</label>
                <input
                  type="text"
                  placeholder="e.g. Royal Jasmine & Peony Bouquet"
                  value={productForm.name}
                  onChange={(e) => setProductForm({ ...productForm, name: e.target.value })}
                  required
                />
              </div>

              <div className="form-grid-2">
                <div className="form-group">
                  <label>Category</label>
                  <select
                    value={productForm.category}
                    onChange={(e) => setProductForm({ ...productForm, category: e.target.value })}
                  >
                    {CATEGORIES.map((c) => (
                      <option key={c} value={c}>
                        {c}
                      </option>
                    ))}
                  </select>
                </div>

                <div className="form-group">
                  <label>Badge Tag</label>
                  <select
                    value={productForm.badge}
                    onChange={(e) => setProductForm({ ...productForm, badge: e.target.value })}
                  >
                    <option value="">None</option>
                    <option value="Bestseller">Bestseller</option>
                    <option value="New">New</option>
                  </select>
                </div>
              </div>

              <div className="form-grid-2">
                <div className="form-group">
                  <label>Price (₹ Whole Rupees)</label>
                  <input
                    type="number"
                    placeholder="4950"
                    value={productForm.price}
                    onChange={(e) => setProductForm({ ...productForm, price: e.target.value })}
                    required
                  />
                </div>

                <div className="form-group">
                  <label>MRP Original Price (Optional ₹)</label>
                  <input
                    type="number"
                    placeholder="5500"
                    value={productForm.mrp}
                    onChange={(e) => setProductForm({ ...productForm, mrp: e.target.value })}
                  />
                </div>
              </div>

              {/* Hex Colors selection for SVG bouquet art */}
              <div className="form-group">
                <label>Illustrated Bouquet SVG Colors (2 Hex Strings)</label>
                <div className="colors-picker-grid">
                  <div className="color-picker-item">
                    <span>Primary Bloom Color:</span>
                    <input
                      type="color"
                      value={productForm.primaryColor}
                      onChange={(e) =>
                        setProductForm({ ...productForm, primaryColor: e.target.value })
                      }
                    />
                    <input
                      type="text"
                      value={productForm.primaryColor}
                      onChange={(e) =>
                        setProductForm({ ...productForm, primaryColor: e.target.value })
                      }
                      style={{ width: '80px' }}
                    />
                  </div>

                  <div className="color-picker-item">
                    <span>Secondary Bloom Color:</span>
                    <input
                      type="color"
                      value={productForm.secondaryColor}
                      onChange={(e) =>
                        setProductForm({ ...productForm, secondaryColor: e.target.value })
                      }
                    />
                    <input
                      type="text"
                      value={productForm.secondaryColor}
                      onChange={(e) =>
                        setProductForm({ ...productForm, secondaryColor: e.target.value })
                      }
                      style={{ width: '80px' }}
                    />
                  </div>
                </div>

                {/* SVG Preview in Modal */}
                <div className="modal-svg-preview">
                  <span>SVG Illustration Preview:</span>
                  <BouquetSVG
                    colors={[productForm.primaryColor, productForm.secondaryColor]}
                    size={80}
                  />
                </div>
              </div>

              <div className="form-group checkbox-group">
                <label className="checkbox-label">
                  <input
                    type="checkbox"
                    checked={productForm.stock}
                    onChange={(e) => setProductForm({ ...productForm, stock: e.target.checked })}
                  />
                  <span>Product is in stock and available for order</span>
                </label>
              </div>

              <div className="form-group">
                <label>Description</label>
                <textarea
                  rows="3"
                  placeholder="One-line description of blooms, ribbons, and foliage."
                  value={productForm.description}
                  onChange={(e) => setProductForm({ ...productForm, description: e.target.value })}
                />
              </div>

              <button type="submit" className="btn-primary" style={{ width: '100%', padding: '12px' }}>
                {editingProduct ? 'Save Changes' : 'Create Product'}
              </button>
            </form>
          </div>
        </div>
      )}

      <style>{`
        .admin-layout {
          display: flex;
          min-height: 100vh;
          background: var(--color-paper-alt);
        }

        /* SIDEBAR */
        .admin-sidebar {
          width: 260px;
          background: var(--color-green-deep);
          color: #FAF6ED;
          display: flex;
          flex-direction: column;
          padding: 24px 16px;
          border-right: 1px solid var(--color-gold);
          flex-shrink: 0;
        }

        .sidebar-logo {
          display: flex;
          align-items: center;
          gap: 12px;
          margin-bottom: 36px;
          padding-left: 8px;
        }

        .sidebar-logo-icon {
          width: 36px;
          height: 36px;
          border-radius: 50%;
          background: rgba(176, 141, 87, 0.3);
          border: 1px solid var(--color-gold);
          display: flex;
          align-items: center;
          justify-content: center;
        }

        .sidebar-title {
          font-family: var(--font-serif);
          font-size: 22px;
          display: block;
          line-height: 1;
        }

        .sidebar-sub {
          font-size: 8px;
          letter-spacing: 0.2em;
          color: var(--color-gold);
        }

        .sidebar-nav {
          display: flex;
          flex-direction: column;
          gap: 8px;
          flex-grow: 1;
        }

        .nav-item {
          background: none;
          border: 1px solid transparent;
          color: rgba(250, 246, 237, 0.8);
          padding: 12px 14px;
          border-radius: 2px;
          font-family: var(--font-sans);
          font-size: 13px;
          font-weight: 500;
          display: flex;
          align-items: center;
          gap: 12px;
          cursor: pointer;
          transition: all 0.2s ease;
          text-align: left;
        }

        .nav-item:hover {
          color: var(--color-gold);
          background: rgba(250, 246, 237, 0.05);
        }

        .nav-item.active {
          background: rgba(176, 141, 87, 0.2);
          color: #FAF6ED;
          border-color: var(--color-gold);
        }

        .sidebar-footer {
          border-top: 1px solid rgba(250, 246, 237, 0.15);
          padding-top: 16px;
          display: flex;
          flex-direction: column;
          gap: 10px;
        }

        .logged-user {
          font-size: 12px;
          color: var(--color-gold);
        }

        .logout-btn {
          background: none;
          border: 1px solid rgba(250, 246, 237, 0.2);
          color: #FAF6ED;
          padding: 8px 12px;
          border-radius: 2px;
          font-size: 12px;
          cursor: pointer;
          display: flex;
          align-items: center;
          gap: 8px;
          transition: all 0.2s ease;
        }

        .logout-btn:hover {
          background: var(--color-rose-deep);
          border-color: var(--color-rose-deep);
        }

        /* MAIN CONTENT */
        .admin-main {
          flex-grow: 1;
          padding: 32px;
          overflow-y: auto;
        }

        .main-header {
          display: flex;
          align-items: center;
          justify-content: space-between;
          margin-bottom: 30px;
        }

        .header-title {
          font-size: 32px;
          color: var(--color-green-deep);
        }

        /* STAT CARDS */
        .stat-cards-grid {
          display: grid;
          grid-template-columns: repeat(4, 1fr);
          gap: 20px;
          margin-bottom: 30px;
        }

        .stat-card {
          padding: 20px;
          display: flex;
          align-items: center;
          gap: 16px;
        }

        .stat-icon-wrapper {
          width: 48px;
          height: 48px;
          border-radius: 4px;
          display: flex;
          align-items: center;
          justify-content: center;
          flex-shrink: 0;
        }

        .stat-label {
          font-size: 10px;
          font-weight: 700;
          letter-spacing: 0.12em;
          color: var(--color-ink-soft);
        }

        .stat-number {
          font-family: var(--font-serif);
          font-size: 26px;
          color: var(--color-green-deep);
          line-height: 1.1;
        }

        .stat-sub {
          font-size: 11px;
          color: var(--color-ink-soft);
        }

        /* DASHBOARD RECENT ORDERS */
        .recent-orders-card {
          padding: 24px;
        }

        .card-header-flex {
          display: flex;
          align-items: center;
          justify-content: space-between;
          margin-bottom: 16px;
        }

        .text-btn {
          background: none;
          border: none;
          color: var(--color-rose-deep);
          font-size: 13px;
          font-weight: 600;
          cursor: pointer;
        }

        .mini-table {
          width: 100%;
          border-collapse: collapse;
          font-size: 13px;
        }

        .mini-table th,
        .mini-table td {
          padding: 10px 12px;
          border-bottom: 1px solid var(--border-hairline);
          text-align: left;
        }

        .mini-table th {
          font-size: 11px;
          text-transform: uppercase;
          letter-spacing: 0.08em;
          color: var(--color-ink-soft);
        }

        /* TABLES */
        .table-card {
          padding: 0;
          overflow-x: auto;
        }

        .admin-table {
          width: 100%;
          border-collapse: collapse;
          font-size: 13px;
        }

        .admin-table th,
        .admin-table td {
          padding: 14px 16px;
          border-bottom: 1px solid var(--border-hairline);
          text-align: left;
        }

        .admin-table th {
          background: var(--color-paper-alt);
          font-size: 11px;
          font-weight: 700;
          text-transform: uppercase;
          letter-spacing: 0.1em;
          color: var(--color-ink-soft);
        }

        .table-art-thumb {
          width: 44px;
          height: 44px;
          background: var(--color-paper-alt);
          border: 1px solid var(--border-hairline);
          display: flex;
          align-items: center;
          justify-content: center;
        }

        .product-table-name {
          display: flex;
          flex-direction: column;
        }

        .mono-sub,
        .mono-text {
          font-family: monospace;
          font-size: 11px;
          color: var(--color-ink-soft);
        }

        .bold-id {
          font-weight: 700;
          font-size: 13px;
          color: var(--color-green-deep);
        }

        .date-sub {
          font-size: 11px;
          color: var(--color-ink-soft);
        }

        .cat-chip {
          font-size: 11px;
          background: var(--color-paper-alt);
          padding: 3px 8px;
          border: 1px solid var(--border-hairline);
          border-radius: 2px;
        }

        .table-price {
          font-family: var(--font-serif);
          font-size: 15px;
          font-weight: 600;
          color: var(--color-green);
        }

        .table-mrp {
          font-size: 11px;
          color: var(--color-ink-soft);
          text-decoration: line-through;
        }

        .stock-badge {
          font-size: 10px;
          font-weight: 600;
          text-transform: uppercase;
          letter-spacing: 0.08em;
          padding: 3px 8px;
          border-radius: 2px;
        }

        .stock-badge.in-stock {
          background: #D4EFDF;
          color: #196F3D;
        }

        .stock-badge.out-stock {
          background: #FADBD8;
          color: #78281F;
        }

        .action-buttons {
          display: flex;
          align-items: center;
          justify-content: flex-end;
          gap: 8px;
        }

        .icon-action-btn {
          background: var(--color-paper-alt);
          border: 1px solid var(--border-hairline);
          padding: 6px;
          border-radius: 2px;
          cursor: pointer;
          color: var(--color-ink);
          transition: all 0.2s ease;
        }

        .icon-action-btn.edit:hover {
          border-color: var(--color-gold);
          color: var(--color-green);
        }

        .icon-action-btn.delete:hover {
          border-color: var(--color-rose-deep);
          color: var(--color-rose-deep);
        }

        /* ORDER STATUS DROPDOWN STYLING */
        .status-select,
        .status-pill {
          font-family: var(--font-sans);
          font-size: 11px;
          font-weight: 600;
          padding: 6px 10px;
          border-radius: 2px;
          outline: none;
          cursor: pointer;
          border: 1px solid var(--border-hairline);
        }

        .status-new {
          background: #E8F8F5;
          color: #117A65;
        }

        .status-confirmed {
          background: #EBF5FB;
          color: #1F618D;
        }

        .status-out-for-delivery {
          background: #FEF9E7;
          color: #B7950B;
        }

        .status-delivered {
          background: #D4EFDF;
          color: #196F3D;
        }

        .status-cancelled {
          background: #FADBD8;
          color: #78281F;
        }

        .customer-info-cell,
        .delivery-info-cell {
          display: flex;
          flex-direction: column;
          gap: 2px;
          font-size: 12px;
        }

        .items-summary-cell ul {
          list-style: none;
          font-size: 11px;
          color: var(--color-ink-soft);
          margin-top: 4px;
        }

        /* MODAL PRODUCT FORM */
        .product-form-modal {
          width: 580px;
        }

        .product-form {
          display: flex;
          flex-direction: column;
          gap: 16px;
          margin-top: 16px;
        }

        .colors-picker-grid {
          display: grid;
          grid-template-columns: 1fr 1fr;
          gap: 16px;
          margin-bottom: 8px;
        }

        .color-picker-item {
          display: flex;
          align-items: center;
          gap: 8px;
          font-size: 12px;
        }

        .modal-svg-preview {
          display: flex;
          align-items: center;
          gap: 16px;
          background: var(--color-paper-alt);
          padding: 10px 14px;
          border: 1px dashed var(--color-gold);
          font-size: 12px;
          color: var(--color-ink-soft);
        }

        .checkbox-group {
          margin: 4px 0;
        }

        .checkbox-label {
          display: flex;
          align-items: center;
          gap: 8px;
          font-size: 13px;
          cursor: pointer;
        }

        @media (max-width: 1024px) {
          .stat-cards-grid {
            grid-template-columns: repeat(2, 1fr);
          }
        }

        @media (max-width: 768px) {
          .admin-layout {
            flex-direction: column;
          }
          .admin-sidebar {
            width: 100%;
          }
          .stat-cards-grid {
            grid-template-columns: 1fr;
          }
          .admin-main {
            padding: 16px;
          }
        }
      `}</style>
    </div>
  );
};

export default AdminDashboardPage;
