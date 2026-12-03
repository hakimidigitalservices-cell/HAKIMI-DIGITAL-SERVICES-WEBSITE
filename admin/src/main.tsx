import React from 'react';



import ReactDOM from 'react-dom/client';



import { createClient } from '@supabase/supabase-js';



import { LogOut, Search, RefreshCw, CheckCircle2, Clock3, FileText, AlertCircle, Phone, MessageCircle, ShieldCheck, LayoutDashboard, Tag, Star, Settings, Instagram, Plus, Users, BarChart3, UserCheck, Trash2, Save, Globe, Sparkles, Bell, Download, Pencil, CalendarDays, Upload, FileDown } from 'lucide-react';



// @ts-ignore - CSS is handled by Vite at runtime.
import './styles.css';





const url = (import.meta as ImportMeta & { env: { VITE_SUPABASE_URL: string; VITE_SUPABASE_ANON_KEY: string } }).env.VITE_SUPABASE_URL;



const key = (import.meta as ImportMeta & { env: { VITE_SUPABASE_URL: string; VITE_SUPABASE_ANON_KEY: string } }).env.VITE_SUPABASE_ANON_KEY;



export const supabase = createClient(url, key);







type AppRow = { id: string; user_id: string | null; charged_amount: number | null; cost_amount: number | null; application_id: string | null; service: string; full_name: string; mobile_number: string; whatsapp_number: string; email: string; state: string; district: string | null; city: string; document_url: string | null; document_name: string | null; license_file_path: string | null; license_file_name: string | null; license_uploaded_at: string | null; status: string; notes: string | null; created_at: string; updated_at: string };



type ServiceRow = { id: string; name: string; slug: string; description: string; price: number | null; old_price: number | null; badge: string | null; category: string | null; is_active: boolean; sort_order: number };



type OfferRow = { id: string; title: string; description: string; service_id: string | null; service_name: string | null; discount_text: string | null; price: number | null; old_price: number | null; starts_at: string | null; ends_at: string | null; is_active: boolean; sort_order: number };



type CustomerRow = { user_id: string; full_name: string; email: string | null; mobile_number: string; whatsapp_number: string; last_sign_in_at: string | null; application_count: number; services: string[]; revenue: number; cost: number; profit: number };



type ProfitRow = { service: string; customers: number; applications: number; revenue: number; cost: number; profit: number };



type ReviewRow = { id: string; customer_name: string; rating: number; review_text: string; source: string; avatar_url: string | null; source_url: string | null; is_featured: boolean; is_active: boolean; created_at: string };
type LicenseRow = {
  id: string;
  application_id: string | null;
  customer_name: string;
  customer_email: string | null;
  phone_number: string;
  license_number: string | null;
  business_name: string;
  business_type: string;
  license_type: string;
  created_date: string;
  duration_years: number | null;
  amount_charged: number | null;
  business_cost: number | null;
  profit_unlock: boolean;
  status: 'In Process' | 'Completed';
  user_id: string | null;
  license_file_path: string | null;
  license_file_name: string | null;
  license_uploaded_at: string | null;
  village_city: string;
  expiry_date: string | null;
  contacted_at: string | null;
  created_at: string;
  notes: string | null;
  pincode: string | null;
  state: string | null;
  district: string | null;
  city: string | null;
  post_office_name: string | null;
  is_lifetime: boolean;
};


const statuses = [
  'Application Received',
  'Documents Under Verification',
  'Processing',
  'Submitted',
  'Approved',
  'Completed',
  'Documents Required',
  'Rejected'
];

const manualLicenseStatuses = ['In Process', 'Completed'];







function Login({ onLogin }: { onLogin: () => void }) {



  const [email, setEmail] = React.useState('hakimidigitalservices@gmail.com');



  const [password, setPassword] = React.useState('');



  const [loading, setLoading] = React.useState(false); const [error, setError] = React.useState(''); const [message, setMessage] = React.useState(''); const [forgot, setForgot] = React.useState(false);



  async function submit(e: React.FormEvent) { e.preventDefault(); setLoading(true); setError(''); setMessage(''); const { data, error } = await supabase.auth.signInWithPassword({ email: email.trim(), password }); if (error || !data.user) { setError(error?.message || 'Invalid email or password.'); setLoading(false); return } const { data: isAdmin, error: adminError } = await supabase.rpc('is_admin'); if (adminError || isAdmin !== true) { await supabase.auth.signOut(); setError(adminError?.message || 'This account is not authorized as an admin.'); setLoading(false); return } onLogin(); setLoading(false) }







  async function sendReset(e: React.FormEvent) {



    e.preventDefault();



    setLoading(true);



    setError('');



    setMessage('');







    const redirectTo = 'https://admin.hakimidigitalservices.in/reset-password';







    const { error } = await supabase.auth.resetPasswordForEmail(



      email.trim(),



      { redirectTo }



    );







    if (error) {



      setError(error.message);



    } else {



      setMessage(



        'Password reset email sent. Open the link to set your new password.'



      );



    }







    setLoading(false);



  }



  if (forgot) return <div className="login-shell"><div className="login-card"><div className="login-head"><div className="shield"><ShieldCheck size={38} /></div><h1>Reset Admin Password</h1><p>Hakimi Digital Services</p></div><form onSubmit={sendReset} className="login-form">{error && <div className="error">{error}</div>}{message && <div className="success">{message}</div>}<label>Admin Email<input type="email" value={email} onChange={e => setEmail(e.target.value)} required /></label><button className="primary" disabled={loading}>{loading ? 'Sending…' : 'Send Reset Email'}</button><button type="button" className="link-btn" onClick={() => { setForgot(false); setError(''); setMessage('') }}>← Back to Login</button></form></div></div>;



  return <div className="login-shell"><div className="login-card"><div className="login-head"><div className="shield"><ShieldCheck size={38} /></div><h1>Admin Panel</h1><p>Hakimi Digital Services</p></div><form onSubmit={submit} className="login-form">{error && <div className="error">{error}</div>}{message && <div className="success">{message}</div>}<label>Admin Email<input type="email" value={email} onChange={e => setEmail(e.target.value)} required /></label><label>Password<input type="password" value={password} onChange={e => setPassword(e.target.value)} required /></label><button className="primary" disabled={loading}>{loading ? 'Signing in…' : 'Secure Admin Login'}</button><button type="button" className="link-btn" onClick={() => { setForgot(true); setError(''); setMessage('') }}>Forgot Password?</button></form></div></div>



}







function Dashboard({ onLogout }: { onLogout: () => void }) {



  const [tab, setTab] = React.useState('overview'); const [apps, setApps] = React.useState<AppRow[]>([]); const [services, setServices] = React.useState<ServiceRow[]>([]); const [offers, setOffers] = React.useState<OfferRow[]>([]); const [reviews, setReviews] = React.useState<ReviewRow[]>([]); const [settings, setSettings] = React.useState<any>({ id: true, seo_title: '', seo_description: '', seo_keywords: '', og_image_url: '', google_site_verification: '', google_analytics_id: '', instagram_username: '', instagram_profile_url: '' });



  const [customers, setCustomers] = React.useState<CustomerRow[]>([]); const [profitRows, setProfitRows] = React.useState<ProfitRow[]>([]); const [licenseRecordCount, setLicenseRecordCount] = React.useState(0); const [licenseCompletedCount, setLicenseCompletedCount] = React.useState(0); const [analyticsError, setAnalyticsError] = React.useState(''); const [loading, setLoading] = React.useState(true); const [search, setSearch] = React.useState(''); const [status, setStatus] = React.useState('All'); const [selected, setSelected] = React.useState<AppRow | null>(null); const [saving, setSaving] = React.useState(false);



  async function load() { setLoading(true); setAnalyticsError(''); const [a, s, o, r, g, c, pf, lr, lc] = await Promise.all([supabase.from('applications').select('*').order('created_at', { ascending: false }), supabase.from('service_catalog').select('*').order('sort_order'), supabase.from('offers').select('*').order('sort_order'), supabase.from('customer_reviews').select('*').order('created_at', { ascending: false }), supabase.from('site_settings').select('*').eq('id', true).maybeSingle(), supabase.rpc('admin_customer_overview'), supabase.rpc('admin_profit_overview'), supabase.from('customer_license_records').select('id', { count: 'exact', head: true }), supabase.from('customer_license_records').select('id', { count: 'exact', head: true }).eq('status', 'Completed')]); if (!a.error) setApps(a.data || []); if (!s.error) setServices(s.data || []); if (!o.error) setOffers(o.data || []); if (!r.error) setReviews(r.data || []); if (!g.error && g.data) setSettings(g.data); if (!c.error) setCustomers(c.data || []); if (!pf.error) setProfitRows(pf.data || []); if (!lr.error) setLicenseRecordCount(lr.count || 0); if (!lc.error) setLicenseCompletedCount(lc.count || 0); if (c.error || pf.error) setAnalyticsError(c.error?.message || pf.error?.message || 'Customer analytics RPC is unavailable. Run the analytics migration in Supabase.'); setLoading(false) }



  React.useEffect(() => { load() }, []);



  async function updateApp(
    id: string,
    nextStatus: string,
    notes: string,
    licenseFile?: File | null,
    linkedUserId?: string | null
  ) {
    setSaving(true);

    try {
      const currentApp = apps.find(item => item.id === id);
      if (!currentApp) throw new Error('Application not found.');

      const targetUserId = linkedUserId || currentApp.user_id;

      if (licenseFile) {
        if (nextStatus !== 'Completed') {
          throw new Error('License PDF can only be uploaded when status is Completed.');
        }
        if (!targetUserId) {
          throw new Error('Select the registered customer login account before uploading the license.');
        }
        if (licenseFile.type !== 'application/pdf' || !licenseFile.name.toLowerCase().endsWith('.pdf')) {
          throw new Error('Only PDF files are allowed.');
        }
        if (licenseFile.size > 10 * 1024 * 1024) {
          throw new Error('PDF file must be 10 MB or smaller.');
        }
      }

      let uploadedPath: string | null = null;
      const updatePayload: Record<string, any> = {
        status: nextStatus,
        notes,
        updated_at: new Date().toISOString()
      };

      if (linkedUserId) updatePayload.user_id = linkedUserId;

      if (licenseFile) {
        const safeName = licenseFile.name.replace(/[^a-zA-Z0-9._-]/g, '_');
        uploadedPath = `${targetUserId}/${currentApp.id}/${Date.now()}-${safeName}`;

        const { error: uploadError } = await supabase.storage
          .from('customer-licenses')
          .upload(uploadedPath, licenseFile, {
            contentType: 'application/pdf',
            upsert: false
          });

        if (uploadError) throw uploadError;

        updatePayload.license_file_path = uploadedPath;
        updatePayload.license_file_name = licenseFile.name;
        updatePayload.license_uploaded_at = new Date().toISOString();
      }

      const { data, error } = await supabase
        .from('applications')
        .update(updatePayload)
        .eq('id', id)
        .select()
        .single();

      if (error || !data) {
        if (uploadedPath) {
          await supabase.storage.from('customer-licenses').remove([uploadedPath]);
        }
        throw error || new Error('Application update failed.');
      }

      // Remove the previous file only after the new file metadata has been saved.
      if (uploadedPath && currentApp.license_file_path) {
        await supabase.storage
          .from('customer-licenses')
          .remove([currentApp.license_file_path]);
      }

      setApps(current => current.map(item => item.id === id ? data as AppRow : item));
      setSelected(data as AppRow);

      try {
        await supabase.functions.invoke('send-application-email', {
          body: {
            application_id: data.application_id,
            service: data.service,
            full_name: data.full_name,
            mobile_number: data.mobile_number,
            whatsapp_number: data.whatsapp_number,
            email: data.email,
            state: data.state,
            city: data.city,
            status: data.status
          }
        });
      } catch (emailError) {
        console.warn('Application email could not be sent:', emailError);
      }

      alert(licenseFile
        ? 'Application updated and license PDF uploaded successfully.'
        : 'Application updated successfully.');
    } catch (error: any) {
      alert('Update failed: ' + (error?.message || 'Unknown error'));
    } finally {
      setSaving(false);
    }
  }


  async function deleteApp(id: string) {
    const confirmed = window.confirm(
      'Permanently delete this test application?'
    );

    if (!confirmed) return;

    setSaving(true);

    try {
      const { data, error } = await supabase
        .from('applications')
        .delete()
        .eq('id', id)
        .select('id');

      console.log('Delete result:', { data, error });

      if (error) {
        alert('Delete failed: ' + error.message);
        return;
      }

      if (!data || data.length === 0) {
        alert(
          'No row was returned. Check Supabase DELETE permissions and RLS.'
        );
        return;
      }

      setApps(current =>
        current.filter(item => item.id !== id)
      );

      setSelected(null);
      alert('Application deleted successfully.');
    } catch (err) {
      console.error('Delete error:', err);
      alert('Unexpected error while deleting application.');
    } finally {
      setSaving(false);
    }
  }




  const filtered = apps.filter(a => [a.application_id, a.full_name, a.mobile_number, a.service, a.city, a.state].join(' ').toLowerCase().includes(search.toLowerCase()) && (status === 'All' || a.status === status));



  const counts = { total: apps.length + licenseRecordCount, inProcess: apps.filter(a => a.status !== 'Completed' && a.status !== 'Rejected').length + Math.max(0, licenseRecordCount - licenseCompletedCount), completed: apps.filter(a => a.status === 'Completed').length + licenseCompletedCount };



  async function saveSettings() { setSaving(true); const { error } = await supabase.from('site_settings').upsert({ ...settings, id: true, updated_at: new Date().toISOString() }); setSaving(false); if (error) alert(error.message); else alert('Settings saved.') }



  return <div className="app-shell"><header className="topbar"><div className="brand"><div className="brand-mark">H</div><div><b>HAKIMI</b><span>DIGITAL SERVICES</span></div></div><div className="top-actions"><button onClick={load} className="icon-btn" title="Refresh"><RefreshCw size={18} /></button><button onClick={async () => { await supabase.auth.signOut(); onLogout() }} className="logout"><LogOut size={17} /> Logout</button></div></header>



    <div className="layout"><aside className="sidebar"><button className={tab === 'overview' ? 'active' : ''} onClick={() => setTab('overview')}><LayoutDashboard size={17} /> Dashboard</button><button className={tab === 'applications' ? 'active' : ''} onClick={() => setTab('applications')}><FileText size={17} /> Applications</button><button className={tab === 'services' ? 'active' : ''} onClick={() => setTab('services')}><Tag size={17} /> Services & Prices</button><button className={tab === 'offers' ? 'active' : ''} onClick={() => setTab('offers')}><Sparkles size={17} /> Offers</button><button className={tab === 'reviews' ? 'active' : ''} onClick={() => setTab('reviews')}><Star size={17} /> Reviews</button><button className={tab === 'customers' ? 'active' : ''} onClick={() => setTab('customers')}><Users size={17} /> Customers & Analytics</button><button className={tab === 'licenses' ? 'active' : ''} onClick={() => setTab('licenses')}><FileText size={17} /> Customer License Records</button><button className={tab === 'seo' ? 'active' : ''} onClick={() => setTab('seo')}><Globe size={17} /> SEO & Instagram</button><div className="side-note"><b>Professional controls</b><span>Everything here is stored in Supabase and shown on the public website only when published.</span></div></aside>



      <main className="content"><div className="title-row"><div><h1>{tab === 'overview' ? 'Admin Dashboard' : tab === 'applications' ? 'Applications' : tab === 'services' ? 'Services & Prices' : tab === 'offers' ? 'Offers & Promotions' : tab === 'reviews' ? 'Customer Reviews' : tab === 'customers' ? 'Customers & Analytics' : tab === 'licenses' ? 'Customer License Records' : 'SEO & Instagram'}</h1></div></div>



        {tab === 'overview' && <><section className="stats"><Stat icon={<Users />} label="Logged-in Customers" value={customers.length} /><Stat icon={<FileText />} label="Total Applications" value={counts.total} /><Stat icon={<Clock3 />} label="In Process" value={counts.inProcess} /><Stat icon={<CheckCircle2 />} label="Completed" value={counts.completed} /></section><section className="quick-grid"><Quick title="Services & Prices" text={`${services.length} services configured`} onClick={() => setTab('services')} /><Quick title="Live Offers" text={`${offers.filter(o => o.is_active).length} offers published`} onClick={() => setTab('offers')} /><Quick title="Reviews" text={`${reviews.filter(r => r.is_active).length} reviews visible`} onClick={() => setTab('reviews')} /><Quick title="Customers & Analytics" text={`${customers.length} customer accounts`} onClick={() => setTab('customers')} /><Quick title="Instagram / SEO" text="Connect social feed and edit SEO" onClick={() => setTab('seo')} /></section></>}



        {tab === 'customers' && <CustomerAnalytics customers={customers} profitRows={profitRows} error={analyticsError} />}

        {tab === 'licenses' && <LicenseRecords onRecordsChanged={load} />}



        {tab === 'applications' && <ApplicationCenter apps={apps} loading={loading} onSelect={setSelected} onRefresh={load} />}



        {tab === 'services' && <ServiceManager rows={services} setRows={setServices} refresh={load} />}



        {tab === 'offers' && <OfferManager rows={offers} setRows={setOffers} refresh={load} services={services} />}



        {tab === 'reviews' && <ReviewManager rows={reviews} setRows={setReviews} refresh={load} />}



        {tab === 'seo' && <SeoManager settings={settings} setSettings={setSettings} save={saveSettings} saving={saving} />}



      </main></div>{selected && <Drawer app={selected} customers={customers} saving={saving} onClose={() => setSelected(null)} onSave={updateApp} onDelete={deleteApp} />}</div>



}



function Stat({ icon, label, value }: { icon: React.ReactNode, label: string, value: number }) { return <div className="stat"><div className="stat-icon">{icon}</div><div><span>{label}</span><strong>{value}</strong></div></div> }



function Quick({ title, text, onClick }: { title: string, text: string, onClick: () => void }) { return <button className="quick" onClick={onClick}><b>{title}</b><span>{text}</span><small>Manage →</small></button> }



function Drawer({ app, customers, saving, onClose, onSave, onDelete }: { app: AppRow, customers: CustomerRow[], saving: boolean, onClose: () => void, onSave: (id: string, s: string, n: string, file?: File | null, linkedUserId?: string | null) => void, onDelete: (id: string) => void }) {



  const initialStatus = statuses.includes(app.status)
    ? app.status
    : app.status === 'In Process'
      ? 'Processing'
      : 'Application Received';
  const [st, setSt] = React.useState(initialStatus);
  const [n, setN] = React.useState(app.notes || '');
  const [licenseFile, setLicenseFile] = React.useState<File | null>(null);
  const matchedCustomer = customers.find(c => (c.email || '').trim().toLowerCase() === (app.email || '').trim().toLowerCase());
  const [linkedCustomerId, setLinkedCustomerId] = React.useState(app.user_id || matchedCustomer?.user_id || '');



  const [charged, setCharged] = React.useState(app.charged_amount == null ? '' : String(app.charged_amount)); const [cost, setCost] = React.useState(app.cost_amount == null ? '' : String(app.cost_amount)); const [finSaving, setFinSaving] = React.useState(false);



  async function saveFinance() { setFinSaving(true); const { error } = await supabase.rpc('admin_set_application_finance', { p_id: app.id, p_charged: charged === '' ? null : Number(charged), p_cost: cost === '' ? null : Number(cost) }); setFinSaving(false); if (error) alert(error.message); else alert('Finance saved. Profit analytics updated.'); }



  const profit = (Number(charged) || 0) - (Number(cost) || 0);



  return <div className="overlay" onClick={onClose}><aside className="drawer" onClick={e => e.stopPropagation()}><div className="drawer-head"><div><span className="muted">Application</span><h2>{app.application_id || 'Application'}</h2></div><button onClick={onClose} className="close">×</button></div><div className="details"><h3>Customer Login Account</h3><div className="login-status"><UserCheck size={16} /><span><b>{linkedCustomerId ? 'Customer account selected' : 'Not linked'}</b><small>License access will be restricted to the selected authenticated account.</small></span></div><label>Link registered customer by email<select value={linkedCustomerId} onChange={e => { setLinkedCustomerId(e.target.value); setLicenseFile(null); }}><option value="">Select customer account…</option>{customers.map(c => <option key={c.user_id} value={c.user_id}>{c.email || 'No email'} — {c.full_name}</option>)}</select></label><h3>Customer Details</h3><p><b>{app.full_name}</b></p><p>{app.mobile_number} · {app.email}</p><p>{app.city}, {app.state}</p><div className="contact-row"><a href={`tel:${app.mobile_number}`}><Phone size={16} /> Call</a><a href={`https://wa.me/91${app.whatsapp_number.replace(/\D/g, '')}`} target="_blank" rel="noreferrer"><MessageCircle size={16} /> WhatsApp</a></div><h3>Service</h3><p>{app.service}</p>{app.document_url && <p><a className="doc" href={app.document_url} target="_blank" rel="noreferrer">View document — {app.document_name || 'file'}</a></p>}<h3>Status</h3><select value={st} onChange={e => { setSt(e.target.value); setLicenseFile(null); }}>{statuses.map(x => <option key={x}>{x}</option>)}</select>{st === 'Completed' && <section className="editor-card" style={{ marginTop: 14 }}><h3><Upload size={17} /> Completed License PDF</h3><p>Upload the final license PDF. The linked customer can access it after logging in.</p>{linkedCustomerId ? <><label>Choose License PDF<input key={licenseFile?.name || 'empty-license-file'} type="file" accept="application/pdf,.pdf" onChange={e => setLicenseFile(e.target.files?.[0] || null)} /></label><small>PDF only · Maximum 10 MB · Private customer storage.</small>{licenseFile && <p>Selected file: <b>{licenseFile.name}</b></p>}{app.license_file_path && <p><b>Currently uploaded:</b> {app.license_file_name || 'License PDF'}{app.license_uploaded_at ? ` · ${new Date(app.license_uploaded_at).toLocaleString('en-IN')}` : ''}</p>}</> : <p className="error">Customer login is not linked to this application. Link a registered customer account before uploading a customer-downloadable license.</p>}</section>}{app.license_file_path && <p><a className="doc" href="#" onClick={async e => { e.preventDefault(); const { data, error } = await supabase.storage.from('customer-licenses').createSignedUrl(app.license_file_path!, 60, { download: app.license_file_name || true }); if (error || !data?.signedUrl) return alert(error?.message || 'Could not create secure download link.'); window.open(data.signedUrl, '_blank', 'noopener,noreferrer'); }}>View / Download uploaded license</a></p>}<h3>Profit Unlock</h3><div className="finance-grid"><label>Customer Charge (₹)<input type="number" min="0" value={charged} onChange={e => setCharged(e.target.value)} placeholder="e.g. 599" /></label><label>Business Cost (₹)<input type="number" min="0" value={cost} onChange={e => setCost(e.target.value)} placeholder="e.g. 150" /></label></div><div className="profit-box"><span>Estimated Profit</span><b>₹{profit.toLocaleString('en-IN')}</b></div><button className="secondary" disabled={finSaving} onClick={saveFinance}>{finSaving ? 'Saving…' : 'Save Finance & Unlock Analytics'}</button><h3>Admin Notes</h3><textarea value={n} onChange={e => setN(e.target.value)} rows={5} /><button className="primary save" disabled={saving} onClick={() => onSave(app.id, st, n, licenseFile, linkedCustomerId || null)}>{saving ? 'Saving…' : 'Save Changes + Email'}</button><button type="button" className="mini danger" disabled={saving} onClick={() => onDelete(app.id)} style={{ marginTop: 12, padding: '10px 14px' }}><Trash2 size={16} /> {saving ? 'Please wait…' : 'Delete Application'}</button></div></aside></div>



}







function ServiceManager({ rows, setRows, refresh }: { rows: ServiceRow[]; setRows: React.Dispatch<React.SetStateAction<ServiceRow[]>>; refresh: () => void }) { const empty = { name: '', slug: '', description: '', price: '', old_price: '', badge: '', category: '', is_active: true, sort_order: 0 }; const [form, setForm] = React.useState<any>(empty); const [editing, setEditing] = React.useState<string | null>(null); async function save() { if (!form.name.trim()) return alert('Service name required'); const payload = { ...form, price: form.price === '' ? null : Number(form.price), old_price: form.old_price === '' ? null : Number(form.old_price), slug: form.slug || form.name.toLowerCase().replace(/[^a-z0-9]+/g, '-').replace(/(^-|-$)/g, ''), sort_order: Number(form.sort_order) || 0 }; const q = editing ? supabase.from('service_catalog').update(payload).eq('id', editing) : supabase.from('service_catalog').insert(payload); const { error } = await q; if (error) alert(error.message); else { setForm(empty); setEditing(null); refresh() } } async function del(id: string) { if (!confirm('Delete this service?')) return; const { error } = await supabase.from('service_catalog').delete().eq('id', id); if (error) alert(error.message); else setRows(r => r.filter(x => x.id !== id)) } return <div className="manager"><div className="editor-card"><h3>{editing ? 'Edit Service' : 'Add Service'}</h3><div className="form-grid"><input placeholder="Service name" value={form.name} onChange={e => setForm({ ...form, name: e.target.value })} /><input placeholder="Slug" value={form.slug} onChange={e => setForm({ ...form, slug: e.target.value })} /><input placeholder="Price ₹" type="number" value={form.price} onChange={e => setForm({ ...form, price: e.target.value })} /><input placeholder="Old price ₹" type="number" value={form.old_price} onChange={e => setForm({ ...form, old_price: e.target.value })} /><input placeholder="Badge e.g. Popular" value={form.badge} onChange={e => setForm({ ...form, badge: e.target.value })} /><input placeholder="Category" value={form.category} onChange={e => setForm({ ...form, category: e.target.value })} /><input placeholder="Sort order" type="number" value={form.sort_order} onChange={e => setForm({ ...form, sort_order: e.target.value })} /><label className="check"><input type="checkbox" checked={form.is_active} onChange={e => setForm({ ...form, is_active: e.target.checked })} /> Publish</label><textarea className="wide" placeholder="Description" value={form.description} onChange={e => setForm({ ...form, description: e.target.value })} /></div><button className="primary" onClick={save}><Save size={16} /> {editing ? 'Update Service' : 'Add Service'}</button>{editing && <button className="secondary" onClick={() => { setEditing(null); setForm(empty) }}>Cancel</button>}</div><ListTable title="Published / Draft Services"><table><thead><tr><th>Service</th><th>Price</th><th>Badge</th><th>Published</th><th></th></tr></thead><tbody>{rows.map(r => <tr key={r.id}><td><b>{r.name}</b><small>{r.description}</small></td><td>{r.price == null ? '—' : `₹${Number(r.price).toLocaleString('en-IN')}`}</td><td>{r.badge || '—'}</td><td>{r.is_active ? 'Yes' : 'Draft'}</td><td><button className="mini" onClick={() => { setEditing(r.id); setForm(r) }}>Edit</button><button className="mini danger" onClick={() => del(r.id)}><Trash2 size={14} /></button></td></tr>)}</tbody></table></ListTable></div> }



function OfferManager({ rows, setRows, refresh, services }: { rows: OfferRow[]; setRows: React.Dispatch<React.SetStateAction<OfferRow[]>>; refresh: () => void; services: ServiceRow[] }) {



  const empty = { title: '', description: '', service_id: '', service_name: '', discount_text: '', price: '', old_price: '', starts_at: '', ends_at: '', is_active: true, sort_order: 0 };



  const [form, setForm] = React.useState<any>(empty); const [editing, setEditing] = React.useState<string | null>(null);



  const selectService = (id: string) => { const svc = services.find(x => x.id === id); setForm((f: any) => ({ ...f, service_id: id, service_name: svc?.name || '', title: svc?.name || '' })) };



  async function save() {



    if (!form.service_id) return alert('Please select a service for this offer.');



    const svc = services.find(x => x.id === form.service_id); if (!svc) return alert('Selected service was not found.');



    const payload = { ...form, service_id: svc.id, service_name: svc.name, title: (form.title || svc.name).trim(), price: form.price === '' ? null : Number(form.price), old_price: form.old_price === '' ? null : Number(form.old_price), starts_at: form.starts_at || null, ends_at: form.ends_at || null, sort_order: Number(form.sort_order) || 0 };



    const q = editing ? supabase.from('offers').update(payload).eq('id', editing) : supabase.from('offers').insert(payload); const { error } = await q;



    if (error) alert(error.message); else { setForm(empty); setEditing(null); refresh() }



  }



  async function del(id: string) { if (!confirm('Delete offer?')) return; const { error } = await supabase.from('offers').delete().eq('id', id); if (error) alert(error.message); else setRows(r => r.filter(x => x.id !== id)) }



  return <div className="manager">



    <div className="editor-card"><h3>{editing ? 'Edit Offer' : 'Create Offer'}</h3>



      <div className="form-grid">



        <label>Offer Title / Service<select value={form.service_id || ''} onChange={e => selectService(e.target.value)}><option value="">Select service…</option>{services.filter(s => s.is_active).map(s => <option key={s.id} value={s.id}>{s.name}{s.category ? ` — ${s.category}` : ''}</option>)}</select></label>



        <label>Offer Title<input placeholder="Auto-filled from selected service" value={form.title} onChange={e => setForm({ ...form, title: e.target.value })} /></label>



        <label>Service Name (Auto)<input value={form.service_name || ''} readOnly /></label>



        <label>Discount<input placeholder="e.g. 20% OFF" value={form.discount_text || ''} onChange={e => setForm({ ...form, discount_text: e.target.value })} /></label>



        <label>Offer Price ₹<input type="number" value={form.price} onChange={e => setForm({ ...form, price: e.target.value })} /></label>



        <label>Old Price ₹<input type="number" value={form.old_price} onChange={e => setForm({ ...form, old_price: e.target.value })} /></label>



        <label>Sort Order<input type="number" value={form.sort_order} onChange={e => setForm({ ...form, sort_order: e.target.value })} /></label>



        <textarea className="wide" placeholder="Offer description" value={form.description} onChange={e => setForm({ ...form, description: e.target.value })} />



        <label className="check"><input type="checkbox" checked={form.is_active} onChange={e => setForm({ ...form, is_active: e.target.checked })} /> Show on website</label>



      </div>



      <button className="primary" onClick={save}><Save size={16} /> {editing ? 'Update Offer' : 'Publish Offer'}</button>{editing && <button className="secondary" onClick={() => { setEditing(null); setForm(empty) }}>Cancel</button>}



    </div>



    <ListTable title="Offers"><table><thead><tr><th>Offer</th><th>Service</th><th>Price</th><th>Discount</th><th>Live</th><th></th></tr></thead><tbody>{rows.map(r => <tr key={r.id}><td><b>{r.title}</b><small>{r.description}</small></td><td>{r.service_name || '—'}</td><td>{r.price == null ? '—' : `₹${Number(r.price).toLocaleString('en-IN')}`}</td><td>{r.discount_text || '—'}</td><td>{r.is_active ? 'Yes' : 'No'}</td><td><button className="mini" onClick={() => { setEditing(r.id); setForm({ ...r, service_id: r.service_id || services.find(s => s.name === r.service_name)?.id || '' }) }}>Edit</button><button className="mini danger" onClick={() => del(r.id)}><Trash2 size={14} /></button></td></tr>)}</tbody></table></ListTable>



  </div>



}



function CustomerAnalytics({ customers, profitRows, error }: { customers: CustomerRow[]; profitRows: ProfitRow[]; error: string }) {



  const [q, setQ] = React.useState('');



  const filtered = customers.filter(c => [c.full_name, c.email || '', c.mobile_number, c.whatsapp_number, c.services.join(' ')].join(' ').toLowerCase().includes(q.toLowerCase()));



  const totals = profitRows.reduce((x, r) => ({ customers: x.customers + r.customers, applications: x.applications + r.applications, revenue: x.revenue + Number(r.revenue || 0), cost: x.cost + Number(r.cost || 0), profit: x.profit + Number(r.profit || 0) }), { customers: 0, applications: 0, revenue: 0, cost: 0, profit: 0 });



  return <div className="manager">



    {error && <div className="error" style={{ marginBottom: 16 }}>Analytics connection error: {error}<br /><small>Run <b>20260904002000_admin_customer_analytics.sql</b> in Supabase SQL Editor, then click Refresh.</small></div>}



    <section className="stats analytics-stats">



      <Stat icon={<Users />} label="Customer Accounts" value={customers.length} />



      <Stat icon={<FileText />} label="Linked Applications" value={totals.applications} />



      <Stat icon={<BarChart3 />} label="Revenue" value={Math.round(totals.revenue)} />



      <Stat icon={<BarChart3 />} label="Profit" value={Math.round(totals.profit)} />



    </section>



    <section className="panel">



      <div className="customer-header">



        <div>



          <h3>Customer Accounts</h3>



          <p>Login details, services used and application count.</p>



        </div>







        <div className="customer-search">



          <Search size={17} />



          <input



            value={q}



            onChange={e => setQ(e.target.value)}



            placeholder="Search customer, email, mobile, service…"



          />



        </div>



      </div>    <div className="table-wrap"><table><thead><tr><th>Customer</th><th>Login</th><th>Mobile / WhatsApp</th><th>Applications</th><th>Services Used</th></tr></thead><tbody>{filtered.length === 0 ? <tr><td colSpan={5} className="empty">No customer accounts found. Make sure the customer analytics SQL migration has been run in Supabase.</td></tr> : filtered.map(c => <tr key={c.user_id}><td><b>{c.full_name}</b><small>{c.email || 'No email'}</small></td><td>{c.last_sign_in_at ? new Date(c.last_sign_in_at).toLocaleString('en-IN') : 'Never'}</td><td>{c.mobile_number || '—'}<small>{c.whatsapp_number || '—'}</small></td><td><b>{c.application_count}</b></td><td>{c.services.length ? c.services.map((x, i) => <span key={x} className="badge" style={{ marginRight: 4 }}>{x}</span>) : 'No application yet'}</td></tr>)}</tbody></table></div>



    </section>



    <section className="panel"><div className="section-head"><div><h3>Profit Unlock — Service / Category Analytics</h3><p>Set Customer Charge and Business Cost inside an application to unlock real profit numbers.</p></div></div><div className="table-wrap"><table><thead><tr><th>Service / Category</th><th>Customers</th><th>Applications</th><th>Revenue</th><th>Cost</th><th>Profit</th></tr></thead><tbody>{profitRows.length === 0 ? <tr><td colSpan={6} className="empty">No application analytics yet. Customer applications will appear here once they are linked to accounts.</td></tr> : profitRows.map(r => <tr key={r.service}><td><b>{r.service}</b></td><td>{r.customers}</td><td>{r.applications}</td><td>₹{Number(r.revenue || 0).toLocaleString('en-IN')}</td><td>₹{Number(r.cost || 0).toLocaleString('en-IN')}</td><td><b>₹{Number(r.profit || 0).toLocaleString('en-IN')}</b></td></tr>)}</tbody></table></div></section>



  </div>



}



function ReviewManager({ rows, setRows, refresh }: { rows: ReviewRow[]; setRows: React.Dispatch<React.SetStateAction<ReviewRow[]>>; refresh: () => void }) { const empty = { customer_name: '', rating: 5, review_text: '', source: 'Customer Feedback', avatar_url: '', source_url: '', is_featured: true, is_active: true }; const [form, setForm] = React.useState<any>(empty); async function save() { if (!form.customer_name.trim() || !form.review_text.trim()) return alert('Please enter customer name and review text.'); const payload = { ...form, customer_name: form.customer_name.trim(), review_text: form.review_text.trim(), source: form.source.trim() || 'Customer Feedback', source_url: form.source_url.trim() || null }; const { error } = await supabase.from('customer_reviews').insert(payload); if (error) alert(error.message); else { setForm(empty); refresh() } } async function del(id: string) { if (!confirm('Delete review?')) return; const { error } = await supabase.from('customer_reviews').delete().eq('id', id); if (error) alert(error.message); else setRows(r => r.filter(x => x.id !== id)) } async function toggle(id: string, key: 'is_active' | 'is_featured', value: boolean) { const { error } = await supabase.from('customer_reviews').update({ [key]: !value }).eq('id', id); if (error) alert(error.message); else setRows(r => r.map(x => x.id === id ? { ...x, [key]: !value } : x)) } return <div className="manager"><div className="editor-card"><div className="section-head"><div><h3>Add Customer Review</h3><p>Add a review here. When Published is enabled, it appears on the client website automatically.</p></div></div><div className="form-grid"><input placeholder="Customer name" value={form.customer_name} onChange={e => setForm({ ...form, customer_name: e.target.value })} /><select value={form.rating} onChange={e => setForm({ ...form, rating: Number(e.target.value) })}>{[5, 4, 3, 2, 1].map(n => <option key={n} value={n}>{n} Stars</option>)}</select><input placeholder="Source (optional)" value={form.source} onChange={e => setForm({ ...form, source: e.target.value })} /><input placeholder="Photo URL (optional)" value={form.avatar_url} onChange={e => setForm({ ...form, avatar_url: e.target.value })} /><textarea className="wide" placeholder="Review text" value={form.review_text} onChange={e => setForm({ ...form, review_text: e.target.value })} /><label className="check"><input type="checkbox" checked={!!form.is_active} onChange={e => setForm({ ...form, is_active: e.target.checked })} /> Published on client website</label><label className="check"><input type="checkbox" checked={!!form.is_featured} onChange={e => setForm({ ...form, is_featured: e.target.checked })} /> Featured review</label></div><button className="primary" onClick={save}><Plus size={16} /> Add Review</button></div><ListTable title="Customer Reviews"><table><thead><tr><th>Customer</th><th>Rating</th><th>Review</th><th>Source</th><th>Published</th><th></th></tr></thead><tbody>{rows.map(r => <tr key={r.id}><td><b>{r.customer_name}</b></td><td>★ {r.rating}</td><td>{r.review_text}</td><td>{r.source}</td><td><button className="mini" onClick={() => toggle(r.id, 'is_active', r.is_active)}>{r.is_active ? 'Yes' : 'No'}</button></td><td><button className="mini danger" onClick={() => del(r.id)}><Trash2 size={14} /></button></td></tr>)}</tbody></table></ListTable></div> }



function ListTable({ title, children }: { title: string, children: React.ReactNode }) { return <section className="panel"><h3 className="panel-title">{title}</h3><div className="table-wrap">{children}</div></section> }



function SeoManager({ settings, setSettings, save, saving }: { settings: any; setSettings: React.Dispatch<React.SetStateAction<any>>; save: () => void; saving: boolean }) { const set = (k: string, v: any) => setSettings((s: any) => ({ ...s, [k]: v })); return <div className="manager"><section className="editor-card"><div className="section-head"><div><h3><Globe size={18} /> SEO Settings</h3><p>These values are used by the public website for search engines and social sharing.</p></div><button className="primary" onClick={save} disabled={saving}><Save size={16} /> Save SEO</button></div><div className="form-grid"><input className="wide" placeholder="SEO title" value={settings.seo_title || ''} onChange={e => set('seo_title', e.target.value)} /><textarea className="wide" placeholder="SEO description" value={settings.seo_description || ''} onChange={e => set('seo_description', e.target.value)} /><input className="wide" placeholder="SEO keywords" value={settings.seo_keywords || ''} onChange={e => set('seo_keywords', e.target.value)} /><input placeholder="OG image URL" value={settings.og_image_url || ''} onChange={e => set('og_image_url', e.target.value)} /><input placeholder="Google site verification" value={settings.google_site_verification || ''} onChange={e => set('google_site_verification', e.target.value)} /><input placeholder="Google Analytics ID e.g. G-XXXX" value={settings.google_analytics_id || ''} onChange={e => set('google_analytics_id', e.target.value)} /></div></section><section className="editor-card"><h3><Instagram size={18} /> Instagram Profile</h3><p>Keep the Instagram profile as a direct link. No API or automatic feed setup is required.</p><div className="form-grid"><input placeholder="Instagram username" value={settings.instagram_username || ''} onChange={e => set('instagram_username', e.target.value)} /><input className="wide" placeholder="Instagram profile URL" value={settings.instagram_profile_url || 'https://www.instagram.com/hakimidigitalservices/'} onChange={e => set('instagram_profile_url', e.target.value)} /></div><button className="primary" onClick={save} disabled={saving}><Save size={16} /> Save Instagram Link</button></section></div> }








function addYearsToDate(dateValue: string, years: number) {
  if (!dateValue || !Number.isFinite(years) || years <= 0) return '';
  const [year, month, day] = dateValue.split('-').map(Number);
  const result = new Date(year + years, month - 1, day);
  if (result.getMonth() !== month - 1) result.setDate(0);
  return `${result.getFullYear()}-${String(result.getMonth() + 1).padStart(2, '0')}-${String(result.getDate()).padStart(2, '0')}`;
}
function dateOnlyToday() {
  const d = new Date();
  return `${d.getFullYear()}-${String(d.getMonth() + 1).padStart(2, '0')}-${String(d.getDate()).padStart(2, '0')}`;
}
function daysFromToday(value: string) {
  if (!value) return null;
  const [y, m, d] = value.split('-').map(Number);
  const target = new Date(y, m - 1, d);
  const [ty, tm, td] = dateOnlyToday().split('-').map(Number);
  return Math.round((target.getTime() - new Date(ty, tm - 1, td).getTime()) / 86400000);
}

function ApplicationCenter({ apps, loading, onSelect, onRefresh }: { apps: AppRow[]; loading: boolean; onSelect: (app: AppRow) => void; onRefresh: () => void }) {
  const [licenseRows, setLicenseRows] = React.useState<LicenseRow[]>([]);
  const [licenseLoading, setLicenseLoading] = React.useState(true);
  const [licenseStatus, setLicenseStatus] = React.useState('All');
  const [webStatus, setWebStatus] = React.useState('All Statuses');
  const [query, setQuery] = React.useState('');

  async function loadLicenseApplications() {
    setLicenseLoading(true);
    const { data, error } = await supabase.from('customer_license_records').select('*').order('created_at', { ascending: false });
    if (error) alert('Customer License Applications load nahi hui: ' + error.message);
    setLicenseRows((data || []) as LicenseRow[]);
    setLicenseLoading(false);
  }
  React.useEffect(() => { loadLicenseApplications(); }, []);

  async function changeLicenseStatus(row: LicenseRow, next: 'In Process' | 'Completed') {
    const { data, error } = await supabase.from('customer_license_records').update({ status: next, updated_at: new Date().toISOString() }).eq('id', row.id).select().single();
    if (error) return alert('Status update nahi hua: ' + error.message);
    setLicenseRows(current => current.map(item => item.id === row.id ? data as LicenseRow : item));
  }

  const filteredWeb = apps.filter(a => [a.application_id, a.full_name, a.mobile_number, a.service, a.city, a.state].join(' ').toLowerCase().includes(query.toLowerCase()) && (webStatus === 'All' || webStatus === 'All Statuses' || a.status === webStatus));
  const filteredLicenses = licenseRows.filter(r => [r.application_id, r.customer_name, r.phone_number, r.business_name, r.license_type].join(' ').toLowerCase().includes(query.toLowerCase()) && (licenseStatus === 'All' || r.status === licenseStatus));

  return <div className="manager" style={{ width: "100%", maxWidth: "100%", margin: "0 auto" }}>
    <section className="panel" style={{ width: "100%", boxSizing: "border-box" }}>
      <div className="customer-header" style={{ display: "flex", alignItems: "center", justifyContent: "space-between", gap: 20, width: "calc(100% - 40px)", margin: "0 auto", padding: "8px 4px" }}><div><h3 style={{ margin: 0 }}>Website Applications</h3></div><span className="badge" style={{ flexShrink: 0, marginRight: 4 }}>{apps.length} Records</span></div>
      <div className="toolbar"><div className="search"><Search size={18} /><input value={query} onChange={e => setQuery(e.target.value)} placeholder="Search name, ID, mobile, service…" /></div><select value={webStatus} onChange={e => setWebStatus(e.target.value)}><option value="All Statuses">All Statuses</option>{statuses.map(x => <option key={x}>{x}</option>)}</select><button className="secondary" onClick={onRefresh}><RefreshCw size={15} /> Refresh</button></div>
      <div className="quick-grid" style={{ display: "flex", justifyContent: "flex-start", alignItems: "stretch", gap: 14, flexWrap: "wrap", width: "calc(100% - 64px)", margin: "0 auto", paddingLeft: "clamp(16px, 7vw, 88px)", boxSizing: "border-box" }}>
        <div className="quick" style={{ flex: "0 1 250px", maxWidth: 280 }}><b>In Progress</b><span>{apps.filter(x => x.status !== 'Completed' && x.status !== 'Rejected').length} applications</span></div>
        <div className="quick" style={{ flex: "0 1 250px", maxWidth: 280 }}><b>Completed</b><span>{apps.filter(x => x.status === 'Completed').length} applications</span></div>
        <div className="quick" style={{ flex: "0 1 250px", maxWidth: 280 }}><b>Rejected</b><span>{apps.filter(x => x.status === 'Rejected').length} applications</span></div>
      </div>
      <div className="table-wrap"><table><thead><tr><th>Application ID</th><th>Customer</th><th>Service</th><th>Location</th><th>Status</th><th>Date</th></tr></thead><tbody>{loading ? <tr><td colSpan={6} className="empty">Loading…</td></tr> : filteredWeb.length === 0 ? <tr><td colSpan={6} className="empty">No website applications found.</td></tr> : filteredWeb.map(a => <tr key={a.id} onClick={() => onSelect(a)} className="clickable"><td><b>{a.application_id || '—'}</b></td><td>{a.full_name}<small>{a.mobile_number}</small></td><td>{a.service}</td><td>{a.city}, {a.state}</td><td><span className="badge">{a.status}</span></td><td>{a.created_at ? new Date(a.created_at).toLocaleDateString('en-IN') : '—'}</td></tr>)}</tbody></table></div>
    </section>
    <section className="panel" style={{ width: "100%", boxSizing: "border-box" }}>
      <div className="customer-header" style={{ display: "flex", alignItems: "center", justifyContent: "space-between", gap: 20, width: "calc(100% - 40px)", margin: "0 auto", padding: "8px 4px" }}><div><h3 style={{ margin: 0 }}>Customer License Applications</h3></div><span className="badge" style={{ flexShrink: 0, marginRight: 4 }}>{licenseRows.length} Records</span></div>
      <div className="toolbar"><div className="search"><Search size={18} /><input value={query} onChange={e => setQuery(e.target.value)} placeholder="Search customer, application ID, phone, license…" /></div><select value={licenseStatus} onChange={e => setLicenseStatus(e.target.value)}><option>All</option>{manualLicenseStatuses.map(x => <option key={x}>{x}</option>)}</select><button className="secondary" onClick={loadLicenseApplications}><RefreshCw size={15} /> Refresh</button></div>
      <div className="quick-grid" style={{ display: "flex", justifyContent: "flex-start", alignItems: "stretch", gap: 14, flexWrap: "wrap", width: "calc(100% - 64px)", margin: "0 auto", paddingLeft: "clamp(16px, 7vw, 88px)", boxSizing: "border-box" }}><div className="quick" style={{ flex: "0 1 250px", maxWidth: 280 }}><b>In Process</b><span>{licenseRows.filter(x => x.status === 'In Process').length} applications</span></div><div className="quick" style={{ flex: "0 1 250px", maxWidth: 280 }}><b>Completed</b><span>{licenseRows.filter(x => x.status === 'Completed').length} applications</span></div></div>
      <div className="table-wrap"><table><thead><tr><th>Application ID</th><th>Customer</th><th>Business</th><th>License</th><th>Status</th><th>Profit</th><th>License File</th></tr></thead><tbody>{licenseLoading ? <tr><td colSpan={7} className="empty">Loading…</td></tr> : filteredLicenses.length === 0 ? <tr><td colSpan={7} className="empty">No customer license applications found.</td></tr> : filteredLicenses.map(row => <tr key={row.id}><td><b>{row.application_id || '—'}</b></td><td>{row.customer_name}<small>{row.phone_number}</small></td><td>{row.business_name}<small>{row.business_type}</small></td><td>{row.license_type}</td><td><select value={row.status || 'In Process'} onChange={e => changeLicenseStatus(row, e.target.value as 'In Process' | 'Completed')}>{manualLicenseStatuses.map(x => <option key={x}>{x}</option>)}</select></td><td>{row.profit_unlock && row.amount_charged != null && row.business_cost != null ? `${Number(row.amount_charged) - Number(row.business_cost) < 0 ? '−' : ''}₹${Math.abs(Number(row.amount_charged) - Number(row.business_cost)).toLocaleString('en-IN')}` : 'Not calculated'}</td><td>{row.license_file_path ? <span className="badge">Uploaded</span> : 'Not uploaded'}</td></tr>)}</tbody></table></div>
    </section>
  </div>;
}

function LicenseRecords({ onRecordsChanged }: { onRecordsChanged: () => void }) {
  const emptyForm = {
    customer_name: '', customer_email: '', phone_number: '', license_number: '', business_name: '', business_type: '',
    license_type: 'FSSAI', created_date: dateOnlyToday(), duration_years: '1', amount_charged: '',
    business_cost: '', profit_unlock: false, status: 'In Process' as 'In Process' | 'Completed', user_id: '',
    village_city: '', expiry_date: '', notes: '', pincode: '', state: '', district: '', city: '',
    post_office_name: '', is_lifetime: false
  };
  const [rows, setRows] = React.useState<LicenseRow[]>([]);
  const [customers, setCustomers] = React.useState<CustomerRow[]>([]);
  const [form, setForm] = React.useState<any>(emptyForm);
  const [editing, setEditing] = React.useState<string | null>(null);
  const [query, setQuery] = React.useState('');
  const [filter, setFilter] = React.useState('all');
  const [loadingRows, setLoadingRows] = React.useState(true);
  const [savingRow, setSavingRow] = React.useState(false);
  const [postalOptions, setPostalOptions] = React.useState<any[]>([]);
  const [pinStatus, setPinStatus] = React.useState('');
  const [selectedPostalId, setSelectedPostalId] = React.useState('');
  const [licenseFile, setLicenseFile] = React.useState<File | null>(null);
  const formPanelRef = React.useRef<HTMLElement | null>(null);

  async function loadRows() {
    setLoadingRows(true);
    const [licenses, customerResult] = await Promise.all([
      supabase.from('customer_license_records').select('*').order('created_at', { ascending: false }),
      supabase.rpc('admin_customer_overview')
    ]);
    if (licenses.error) alert('License records load nahi ho sake: ' + licenses.error.message);
    if (customerResult.error) console.warn('Customer account list unavailable:', customerResult.error.message);
    setRows((licenses.data || []) as LicenseRow[]);
    setCustomers((customerResult.data || []) as CustomerRow[]);
    setLoadingRows(false);
  }
  React.useEffect(() => { loadRows(); }, []);

  React.useEffect(() => {
    if (!form.is_lifetime && form.created_date && form.duration_years) {
      setForm((f: any) => ({ ...f, expiry_date: addYearsToDate(f.created_date, Number(f.duration_years)) }));
    } else if (form.is_lifetime) setForm((f: any) => ({ ...f, expiry_date: '' }));
  }, [form.created_date, form.duration_years, form.is_lifetime]);

  async function lookupPincode(pin: string) {
    setPostalOptions([]); setSelectedPostalId(''); setPinStatus('');
    setForm((f: any) => ({ ...f, state: '', district: '', city: '', post_office_name: '', village_city: '' }));
    if (!/^\d{6}$/.test(pin)) return;
    setPinStatus('Searching PIN Code…');
    const { data, error } = await supabase.from('india_postal_locations').select('id,pincode,post_office_name,district_id,state_id,taluk').eq('pincode', pin).eq('is_active', true).order('post_office_name');
    if (error) { setPinStatus('PIN lookup failed: ' + error.message); return; }
    if (!data || data.length === 0) { setPinStatus('Is PIN Code ke liye koi Post Office nahi mila.'); return; }
    setPostalOptions(data); setPinStatus(`${data.length} Post Office option(s) found. Correct Post Office select karein.`);
    if (data.length === 1) await choosePostOffice(data[0].id, data);
  }

  async function choosePostOffice(id: string, options = postalOptions) {
    setSelectedPostalId(id);
    const office = options.find((x: any) => x.id === id);
    if (!office) return;
    const [{ data: districtRow, error: districtError }, { data: stateRow, error: stateError }] = await Promise.all([
      supabase.from('india_districts').select('name').eq('id', office.district_id).single(),
      supabase.from('india_states').select('name').eq('id', office.state_id).single()
    ]);
    if (districtError || stateError) { setPinStatus('Post Office mila, lekin State/District load nahi hua: ' + (districtError?.message || stateError?.message)); return; }
    const locality = office.post_office_name || office.taluk || '';
    setForm((f: any) => ({ ...f, pincode: office.pincode, state: stateRow?.name || '', district: districtRow?.name || '', city: locality, post_office_name: office.post_office_name || '', village_city: locality }));
    setPinStatus('PIN Code, State, District aur Post Office selected.');
  }

  function resetForm() {
    setEditing(null); setPostalOptions([]); setSelectedPostalId(''); setPinStatus(''); setLicenseFile(null);
    setForm({ ...emptyForm, created_date: dateOnlyToday() });
  }

  function startEdit(row: LicenseRow) {
    setEditing(row.id); setPostalOptions([]); setSelectedPostalId(''); setLicenseFile(null);
    setForm({
      customer_name: row.customer_name || '', customer_email: row.customer_email || customers.find(c => c.user_id === row.user_id)?.email || '', phone_number: row.phone_number || '', license_number: row.license_number || '',
      business_name: row.business_name || '', business_type: row.business_type || '', license_type: row.license_type || 'FSSAI',
      created_date: row.created_date, duration_years: row.is_lifetime ? 'lifetime' : String(row.duration_years || 1),
      amount_charged: row.amount_charged == null ? '' : String(row.amount_charged),
      business_cost: row.business_cost == null ? '' : String(row.business_cost), profit_unlock: !!row.profit_unlock,
      status: row.status || 'In Process', user_id: row.user_id || customers.find(c => (c.email || '').trim().toLowerCase() === (row.customer_email || '').trim().toLowerCase())?.user_id || '', village_city: row.village_city || '',
      expiry_date: row.expiry_date || '', notes: row.notes || '', pincode: row.pincode || '', state: row.state || '',
      district: row.district || '', city: row.city || '', post_office_name: row.post_office_name || '', is_lifetime: !!row.is_lifetime
    });
    window.setTimeout(() => formPanelRef.current?.scrollIntoView({ behavior: 'smooth', block: 'start' }), 0);
  }

  async function uploadLicense(row: LicenseRow, file: File) {
    if (row.status !== 'Completed') throw new Error('License PDF sirf Completed status par upload ho sakti hai.');
    if (!row.customer_email || !/^[^\s@]+@[^\s@]+\.[^\s@]+$/.test(row.customer_email)) throw new Error('Valid customer email required hai.');
    if (file.type !== 'application/pdf' || !file.name.toLowerCase().endsWith('.pdf')) throw new Error('Sirf PDF file upload karein.');
    if (file.size > 10 * 1024 * 1024) throw new Error('PDF file 10 MB se chhoti honi chahiye.');
    const safeName = file.name.replace(/[^a-zA-Z0-9._-]/g, '_');
    const folderId = row.application_id || row.id;
    const path = `${row.id}/${folderId}/${Date.now()}-${safeName}`;
    const { error: uploadError } = await supabase.storage.from('customer-licenses').upload(path, file, { contentType: 'application/pdf', upsert: false });
    if (uploadError) throw uploadError;
    const { error: updateError } = await supabase.from('customer_license_records').update({ license_file_path: path, license_file_name: file.name, license_uploaded_at: new Date().toISOString(), updated_at: new Date().toISOString() }).eq('id', row.id);
    if (updateError) {
      await supabase.storage.from('customer-licenses').remove([path]);
      throw updateError;
    }
  }

  async function openLicense(row: LicenseRow) {
    if (!row.license_file_path) return alert('Is record ke liye PDF upload nahi hui hai.');
    const { data, error } = await supabase.storage.from('customer-licenses').createSignedUrl(row.license_file_path, 60);
    if (error || !data?.signedUrl) return alert('License open nahi hua: ' + (error?.message || 'Signed URL unavailable'));
    window.open(data.signedUrl, '_blank', 'noopener,noreferrer');
  }

  async function saveRecord() {
    if (!form.customer_name.trim() || !form.phone_number.trim() || !form.customer_email.trim() || !form.business_name.trim() || !form.business_type.trim() || !form.license_type || !form.created_date || (!form.is_lifetime && !form.duration_years) || !form.village_city.trim()) {
      return alert('Customer Name, Phone, Customer Email, Business Name, Business Type, License Type, Created Date, Duration aur Village/City required hain.');
    }
    if (!/^\d{10}$/.test(form.phone_number)) return alert('Customer mobile number exactly 10 digits ka hona chahiye.');
    if (form.pincode && !/^\d{6}$/.test(form.pincode)) return alert('PIN Code exactly 6 digits ka hona chahiye.');
    if (!/^[^\s@]+@[^\s@]+\.[^\s@]+$/.test(form.customer_email.trim())) return alert('Valid customer email enter karein.');
    if (form.amount_charged !== '' && (Number(form.amount_charged) < 0 || !Number.isFinite(Number(form.amount_charged)))) return alert('Valid Customer Rate enter karein.');
    if (form.business_cost !== '' && (Number(form.business_cost) < 0 || !Number.isFinite(Number(form.business_cost)))) return alert('Valid Business Cost enter karein.');
    if (licenseFile && form.status !== 'Completed') return alert('License PDF upload karne se pehle Application Status Completed karein.');

    const lifetime = !!form.is_lifetime;
    const duration = lifetime ? null : Number(form.duration_years);
    const payload = {
      customer_name: form.customer_name.trim(), customer_email: form.customer_email.trim().toLowerCase() || null, phone_number: form.phone_number, license_number: form.license_number.trim() || null,
      business_name: form.business_name.trim(), business_type: form.business_type.trim(), license_type: form.license_type,
      created_date: form.created_date, duration_years: duration, is_lifetime: lifetime, amount_charged: form.amount_charged === '' ? null : Number(form.amount_charged),
      business_cost: form.business_cost === '' ? null : Number(form.business_cost),
      profit_unlock: !!form.profit_unlock && form.amount_charged !== '' && form.business_cost !== '', status: form.status, user_id: form.user_id || null,
      village_city: form.village_city.trim(), pincode: form.pincode || null, state: form.state || null, district: form.district || null,
      city: form.city || null, post_office_name: form.post_office_name || null, notes: form.notes.trim() || null,
      expiry_date: lifetime ? null : (form.expiry_date || addYearsToDate(form.created_date, duration || 1)), updated_at: new Date().toISOString()
    };
    setSavingRow(true);
    try {
      const result = editing
        ? await supabase.from('customer_license_records').update(payload).eq('id', editing).select().single()
        : await supabase.from('customer_license_records').insert(payload).select().single();
      if (result.error || !result.data) throw result.error || new Error('Record save nahi hua.');
      if (licenseFile) await uploadLicense(result.data as LicenseRow, licenseFile);
      alert(editing
        ? 'Customer License Record updated. Application ID: ' + (result.data as LicenseRow).application_id
        : 'Customer License Record saved. Application ID: ' + (result.data as LicenseRow).application_id);
      resetForm(); await loadRows(); onRecordsChanged();
    } catch (err: any) {
      alert('Record save/upload nahi hua: ' + (err?.message || 'Unknown error'));
    } finally { setSavingRow(false); }
  }

  async function deleteRecord(id: string) {
    if (!window.confirm('Is customer license record ko permanently delete karna hai?')) return;
    const row = rows.find(x => x.id === id);
    const { error } = await supabase.from('customer_license_records').delete().eq('id', id);
    if (error) alert('Delete failed: ' + error.message);
    else {
      if (row?.license_file_path) await supabase.storage.from('customer-licenses').remove([row.license_file_path]);
      setRows(current => current.filter(item => item.id !== id)); onRecordsChanged();
    }
  }

  async function markContacted(row: LicenseRow) {
    const { data, error } = await supabase.from('customer_license_records').update({ contacted_at: new Date().toISOString() }).eq('id', row.id).select().single();
    if (error) alert('Contact status update nahi hua: ' + error.message);
    else setRows(current => current.map(item => item.id === row.id ? data as LicenseRow : item));
  }

  const filteredRows = rows.filter(row => {
    const text = [row.application_id, row.customer_name, row.customer_email, row.phone_number, row.business_name, row.business_type, row.license_type, row.village_city, row.pincode, row.state, row.district, row.notes].join(' ').toLowerCase();
    if (!text.includes(query.toLowerCase())) return false;
    const days = row.expiry_date ? daysFromToday(row.expiry_date) : null;
    if (filter === 'upcoming') return days !== null && days >= 0 && days <= 30;
    if (filter === 'expired') return days !== null && days < 0;
    if (filter === 'contacted') return !!row.contacted_at;
    if (filter === 'no-expiry') return !row.expiry_date;
    if (filter === 'in-process') return row.status === 'In Process';
    if (filter === 'completed') return row.status === 'Completed';
    return true;
  });
  const upcoming = rows.filter(r => { const d = r.expiry_date ? daysFromToday(r.expiry_date) : null; return d !== null && d >= 0 && d <= 30; });
  const expired = rows.filter(r => r.expiry_date && (daysFromToday(r.expiry_date) ?? 0) < 0);
  const dueReminders = rows.filter(r => r.expiry_date && (daysFromToday(r.expiry_date) ?? 99999) <= 30).sort((a, b) => (a.expiry_date || '').localeCompare(b.expiry_date || ''));
  const estimatedProfit = Number(form.amount_charged || 0) - Number(form.business_cost || 0);
  const canEstimateProfit = form.amount_charged !== '' && form.business_cost !== '';

  function exportCsv() {
    const headers = ['Application ID', 'Status', 'Customer Name', 'Customer Email', 'Phone Number', 'License Number', 'Business Name', 'Business Type', 'License Type', 'Created Date', 'Duration', 'Customer Charges', 'Business Cost', 'Estimated Profit', 'PIN Code', 'State', 'District', 'City / Post Office', 'Notes', 'Expiry Date', 'Contacted At'];
    const data = filteredRows.map(r => [r.application_id, r.status, r.customer_name, r.customer_email || '', r.phone_number, r.license_number || '', r.business_name, r.business_type, r.license_type, r.created_date, r.is_lifetime ? 'Lifetime' : `${r.duration_years || ''} Year(s)`, r.amount_charged, r.business_cost, r.profit_unlock ? Number(r.amount_charged || 0) - Number(r.business_cost || 0) : '', r.pincode, r.state, r.district, r.post_office_name || r.city || r.village_city, r.notes, r.expiry_date, r.contacted_at || '']);
    const cell = (v: any) => `"${String(v ?? '').replace(/"/g, '""')}"`;
    const csv = '\uFEFF' + [headers, ...data].map(line => line.map(cell).join(',')).join('\r\n');
    const blob = new Blob([csv], { type: 'text/csv;charset=utf-8;' });
    const url = URL.createObjectURL(blob); const link = document.createElement('a'); link.href = url; link.download = `hakimi-license-records-${dateOnlyToday()}.csv`; link.click(); URL.revokeObjectURL(url);
  }

  return <div className="manager">
    <section className="editor-card" ref={formPanelRef}>
      <div className="section-head"><div><h3>{editing ? 'Edit Customer License' : 'Add Customer License'}</h3><p>Every manual record gets a unique Application ID automatically.</p></div></div>
      <div className="form-grid">
        <label>Customer Name <span className="required-star">*</span><input required value={form.customer_name} onChange={e => setForm({ ...form, customer_name: e.target.value })} placeholder="Customer full name" /></label>
        <label>Customer Phone Number <span className="required-star">*</span><input type="tel" inputMode="numeric" autoComplete="tel-national" maxLength={10} required value={form.phone_number} onChange={e => setForm({ ...form, phone_number: e.target.value.replace(/\D/g, '').slice(0, 10) })} placeholder="Enter 10 digit mobile number" /></label>
        <label>Application ID <span className="optional-hint">Auto-generated · Read-only</span><input readOnly value={editing ? (rows.find(r => r.id === editing)?.application_id || 'Application ID unavailable') : 'Generated automatically after saving'} /></label>
        <label>Customer Login Email <span className="required-star">*</span><input required type="email" autoComplete="email" value={form.customer_email} onChange={e => { const email = e.target.value.trim().toLowerCase(); const matched = customers.find(c => (c.email || '').trim().toLowerCase() === email); setForm((f: any) => ({ ...f, customer_email: e.target.value, user_id: matched?.user_id || '' })); }} placeholder="Enter customer email" /><small>{form.customer_email && form.user_id ? 'Existing account found. License will be linked to this account.' : form.customer_email ? 'Account not registered yet. Save the record now; when the customer registers with this exact email and verifies it, the license will link automatically.' : 'Required. Customer must later register/login using this same email to access the license.'}</small></label>
        <label>License Number <span className="optional-hint">Optional</span><input value={form.license_number} onChange={e => setForm({ ...form, license_number: e.target.value })} placeholder="Enter license number" /></label>
        <label>Business Name <span className="required-star">*</span><input required value={form.business_name} onChange={e => setForm({ ...form, business_name: e.target.value })} placeholder="Business / shop name" /></label>
        <label>Business Type <span className="required-star">*</span><input required value={form.business_type} onChange={e => setForm({ ...form, business_type: e.target.value })} placeholder="e.g. Restaurant, Pharma Distributor" /></label>
        <label>License Type <span className="required-star">*</span><select required value={form.license_type} onChange={e => setForm({ ...form, license_type: e.target.value })}>{['FSSAI', 'Shop Act', 'Udyam', 'GST', 'IEC', 'Other'].map(v => <option key={v}>{v}</option>)}</select></label>
        <label>License Created Date <span className="required-star">*</span><input required type="date" value={form.created_date} onChange={e => setForm({ ...form, created_date: e.target.value })} /></label>
        <label>License Duration <span className="required-star">*</span><select required value={form.is_lifetime ? 'lifetime' : form.duration_years} onChange={e => setForm({ ...form, is_lifetime: e.target.value === 'lifetime', duration_years: e.target.value === 'lifetime' ? '' : e.target.value, expiry_date: e.target.value === 'lifetime' ? '' : form.expiry_date })}><option value="1">1 Year</option><option value="2">2 Years</option><option value="3">3 Years</option><option value="4">4 Years</option><option value="5">5 Years</option><option value="lifetime">Lifetime</option></select></label>
        <label>Customer Rate / Charges (₹) <span className="optional-hint">Optional</span><input type="number" min="0" step="0.01" value={form.amount_charged} onChange={e => setForm({ ...form, amount_charged: e.target.value })} placeholder="e.g. 999" /></label>
        <label>Application Status <span className="required-star">*</span><select value={form.status} onChange={e => { setForm({ ...form, status: e.target.value }); if (e.target.value !== 'Completed') setLicenseFile(null); }}><option>In Process</option><option>Completed</option></select></label>
        <label className="check wide"><input type="checkbox" checked={!!form.profit_unlock} onChange={e => setForm({ ...form, profit_unlock: e.target.checked })} /> Profit Unlock <span className="optional-hint">Optional</span></label>
        {form.profit_unlock && <><label>Business Cost (₹) <span className="optional-hint">Optional</span><input type="number" min="0" step="0.01" value={form.business_cost} onChange={e => setForm({ ...form, business_cost: e.target.value })} placeholder="Enter business cost" /></label>{canEstimateProfit && <div className="profit-box"><span>{estimatedProfit >= 0 ? 'Estimated Profit' : 'Estimated Loss'}<small style={{ display: 'block', fontWeight: 400, marginTop: 4 }}>Customer Rate ₹{Number(form.amount_charged).toLocaleString('en-IN')} − Business Cost ₹{Number(form.business_cost).toLocaleString('en-IN')}</small></span><b>{estimatedProfit < 0 ? '−' : ''}₹{Math.abs(estimatedProfit).toLocaleString('en-IN')}</b></div>}</>}
        <label>PIN Code<input inputMode="numeric" maxLength={6} value={form.pincode} onChange={e => { const pin = e.target.value.replace(/\D/g, '').slice(0, 6); setForm({ ...form, pincode: pin }); if (pin.length === 6) lookupPincode(pin); else { setPostalOptions([]); setPinStatus(''); setSelectedPostalId(''); setForm((f: any) => ({ ...f, pincode: pin, state: '', district: '', city: '', post_office_name: '', village_city: '' })); } }} placeholder="Enter 6 digit PIN Code" /></label>
        {postalOptions.length > 0 && <label className="wide">Select Post Office / City<select value={selectedPostalId} onChange={e => choosePostOffice(e.target.value)}><option value="">Choose correct Post Office</option>{postalOptions.map((office: any) => <option key={office.id} value={office.id}>{office.post_office_name}{office.taluk ? ` — ${office.taluk}` : ''}</option>)}</select></label>}
        {pinStatus && <p className="wide muted">{pinStatus}</p>}
        <label>State<input readOnly value={form.state} placeholder="Auto-filled from PIN Code" /></label>
        <label>District<input readOnly value={form.district} placeholder="Auto-filled from PIN Code" /></label>
        <label>City / Post Office<input readOnly value={form.city} placeholder="Select Post Office above" /></label>
        <label>Village / City <span className="required-star">*</span><input required value={form.village_city} onChange={e => setForm({ ...form, village_city: e.target.value, city: e.target.value })} placeholder="Village / City (editable)" /></label>
        {!form.is_lifetime && <label>Expiry Date (Auto)<input required type="date" value={form.expiry_date || ''} readOnly /></label>}
        {form.status === 'Completed' && <div className="wide license-upload-field"><label>Upload License PDF <span className="optional-hint">Optional</span><input type="file" accept="application/pdf,.pdf" onChange={e => setLicenseFile(e.target.files?.[0] || null)} /><small>PDF only · Maximum 10 MB. Customer will access it after registering/logging in with the email above.</small></label>{licenseFile && <div className="selected-file"><span><b>{licenseFile.name}</b><small>{(licenseFile.size / (1024 * 1024)).toFixed(2)} MB</small></span><button type="button" className="remove-file" aria-label="Cancel selected file" title="Remove selected file" onClick={() => setLicenseFile(null)}>×</button></div>}</div>}
        {editing && rows.find(r => r.id === editing)?.license_file_path && <div className="wide"><button type="button" className="secondary" onClick={() => openLicense(rows.find(r => r.id === editing)!)}><FileDown size={16} /> View / Download Current License</button></div>}
        <label className="wide">Admin Notes<textarea value={form.notes} onChange={e => setForm({ ...form, notes: e.target.value })} placeholder="Internal notes about this customer/license…" rows={3} /></label>
      </div>
      <p className="muted" style={{ marginTop: 10 }}>Duration aur Created Date select karte hi expiry automatically calculate hogi. Lifetime license par expiry date save nahi hogi aur reminder nahi aayega.</p>
      <button className="primary" onClick={saveRecord} disabled={savingRow}><Save size={16} /> {savingRow ? 'Saving…' : editing ? 'Update Customer Record' : 'Save Customer Record'}</button>
      {editing && <button className="secondary" onClick={resetForm} style={{ marginLeft: 8 }}>Cancel Edit</button>}
    </section>

    <section className="stats analytics-stats"><Stat icon={<Users />} label="Total License Records" value={rows.length} /><Stat icon={<Clock3 />} label="In Process" value={rows.filter(r => r.status === 'In Process').length} /><Stat icon={<CheckCircle2 />} label="Completed" value={rows.filter(r => r.status === 'Completed').length} /><Stat icon={<CalendarDays />} label="Expiring in 30 Days" value={upcoming.length} /><Stat icon={<AlertCircle />} label="Expired Licenses" value={expired.length} /></section>

    <section className="panel license-expiry-panel"><div className="section-head"><div><h3><Bell size={18} /> License Expiry Reminders</h3></div></div>{dueReminders.length === 0 ? <p className="empty">Abhi koi expiry reminder due nahi hai.</p> : <div className="table-wrap"><table><thead><tr><th>Customer</th><th>License</th><th>Expiry Date</th><th>Reminder</th><th>Contact</th></tr></thead><tbody>{dueReminders.map(row => { const days = daysFromToday(row.expiry_date || '')!; const label = days < 0 ? `Expired ${Math.abs(days)} days ago` : days === 0 ? 'Expires today' : `${days} days left`; return <tr key={row.id}><td><b>{row.customer_name}</b><small>{row.business_name} · {row.village_city || 'Location not added'}</small></td><td>{row.license_type}<small>{row.phone_number}</small></td><td>{row.expiry_date}</td><td><span className="badge">{label}</span>{row.contacted_at && <small>Contacted: {new Date(row.contacted_at).toLocaleDateString('en-IN')}</small>}</td><td><div style={{ display: 'flex', gap: 6, flexWrap: 'wrap' }}><a className="mini" href={`tel:${row.phone_number}`}>Call</a><button className="mini" onClick={() => markContacted(row)}>Mark Contacted</button></div></td></tr>; })}</tbody></table></div>}</section>

    <section className="panel">
      <div className="customer-header"><div><h3>All Customer License Records</h3><p>Manual License Applications, Profit and PDF Upload.</p></div><button className="secondary" onClick={exportCsv} disabled={!filteredRows.length}><Download size={16} /> Export CSV</button></div>
      <div className="toolbar"><div className="search"><Search size={18} /><input value={query} onChange={e => setQuery(e.target.value)} placeholder="Search name, application ID, phone, business, PIN…" /></div><select value={filter} onChange={e => setFilter(e.target.value)}><option value="all">All Records</option><option value="in-process">In Process</option><option value="completed">Completed</option><option value="upcoming">Expiring in 30 Days</option><option value="expired">Expired</option><option value="contacted">Contacted</option><option value="no-expiry">No Expiry / Lifetime</option></select></div>
      <div className="table-wrap"><table><thead><tr><th>Application ID</th><th>Customer</th><th>Business</th><th>License</th><th>Status</th><th>Customer Charges</th><th>Profit</th><th>PDF</th><th>Actions</th></tr></thead><tbody>{loadingRows ? <tr><td colSpan={9} className="empty">Loading records…</td></tr> : filteredRows.length === 0 ? <tr><td colSpan={9} className="empty">No manual license records found.</td></tr> : filteredRows.map(row => <tr key={row.id}><td><b>{row.application_id || '—'}</b></td><td><b>{row.customer_name}</b><small>{row.phone_number}</small><small>{row.customer_email || 'Email missing'}</small>{row.user_id && <small>Customer linked</small>}</td><td>{row.business_name}<small>{row.business_type}</small></td><td>{row.license_type}<small>{row.license_number || 'No license number'}</small></td><td><span className="badge">{row.status || 'In Process'}</span></td><td>{row.amount_charged == null ? '—' : `₹${Number(row.amount_charged).toLocaleString('en-IN')}`}</td><td>{row.profit_unlock && row.amount_charged != null && row.business_cost != null ? `${Number(row.amount_charged) - Number(row.business_cost) < 0 ? '−' : ''}₹${Math.abs(Number(row.amount_charged) - Number(row.business_cost)).toLocaleString('en-IN')}` : 'Not calculated'}</td><td>{row.license_file_path ? <button className="mini" onClick={() => openLicense(row)}><Download size={14} /> View / Download</button> : 'Not uploaded'}</td><td><div style={{ display: 'flex', gap: 6, flexWrap: 'wrap' }}><button className="mini" onClick={() => startEdit(row)}><Pencil size={14} /> Edit</button><button className="mini danger" onClick={() => deleteRecord(row.id)}><Trash2 size={14} /></button></div></td></tr>)}</tbody></table></div>
    </section>
  </div>;
}

function PasswordRecovery({ onDone }: { onDone: () => void }) { const [password, setPassword] = React.useState(''); const [confirm, setConfirm] = React.useState(''); const [error, setError] = React.useState(''); const [message, setMessage] = React.useState(''); const [saving, setSaving] = React.useState(false); async function save(e: React.FormEvent) { e.preventDefault(); setError(''); setMessage(''); if (password.length < 8) { setError('Password must be at least 8 characters.'); return } if (password !== confirm) { setError('Passwords do not match.'); return } setSaving(true); const { error } = await supabase.auth.updateUser({ password }); if (error) setError(error.message); else { setMessage('Password updated successfully. You can now log in.'); await supabase.auth.signOut(); setTimeout(onDone, 900) } setSaving(false) } return <div className="login-shell"><div className="login-card"><div className="login-head"><div className="shield"><ShieldCheck size={38} /></div><h1>Set New Password</h1><p>Hakimi Digital Services</p></div><form onSubmit={save} className="login-form">{error && <div className="error">{error}</div>}{message && <div className="success">{message}</div>}<label>New Password<input type="password" value={password} onChange={e => setPassword(e.target.value)} minLength={8} required /></label><label>Confirm Password<input type="password" value={confirm} onChange={e => setConfirm(e.target.value)} minLength={8} required /></label><button className="primary" disabled={saving}>{saving ? 'Updating…' : 'Update Password'}</button></form></div></div> }







function App() { const [session, setSession] = React.useState<any>(null); const [checking, setChecking] = React.useState(true); const [recovery, setRecovery] = React.useState(false); React.useEffect(() => { const isRecovery = window.location.pathname === '/reset-password' || new URLSearchParams(window.location.search).get('type') === 'recovery' || window.location.hash.includes('type=recovery'); if (isRecovery) setRecovery(true); supabase.auth.getSession().then(({ data }) => { setSession(data.session); setChecking(false) }); const { data } = supabase.auth.onAuthStateChange((event, s) => { setSession(s); if (event === 'PASSWORD_RECOVERY') setRecovery(true) }); return () => data.subscription.unsubscribe() }, []); if (checking) return <div className="login-shell"><b>Loading Admin Panel…</b></div>; if (recovery) return <PasswordRecovery onDone={() => { setRecovery(false); window.history.replaceState({}, '', window.location.pathname); }} />; if (!session) return <Login onLogin={async () => { const { data } = await supabase.auth.getSession(); setSession(data.session) }} />; return <Dashboard onLogout={() => setSession(null)} /> }







ReactDOM.createRoot(document.getElementById('root')!).render(<App />);
