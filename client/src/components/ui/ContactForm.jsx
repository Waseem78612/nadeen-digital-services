import { useState } from 'react';
import { Send, Loader2 } from 'lucide-react';
import toast from 'react-hot-toast';
import { tw, cn } from '../../utils/cn.js';

const SERVICES = ['Web Design','Printing','CCTV Installation','Software Development','Networking','Graphic Design','Digital Marketing','Architectural Design','Other'];

export default function ContactForm() {
  const [loading, setLoading] = useState(false);
  const [form, setForm] = useState({ name:'', email:'', phone:'', service:'', message:'' });
  const set = e => setForm(p => ({ ...p, [e.target.name]: e.target.value }));

  const handleSubmit = async e => {
    e.preventDefault(); setLoading(true);
    try {
      const res  = await fetch('/api/contact', { method:'POST', headers:{'Content-Type':'application/json'}, body: JSON.stringify(form) });
      const data = await res.json();
      if (data.success) { toast.success("Message sent! We'll contact you soon."); setForm({ name:'', email:'', phone:'', service:'', message:'' }); }
      else toast.error(data.message || 'Something went wrong.');
    } catch { toast.error('Network error. Try again.'); }
    finally { setLoading(false); }
  };

  return (
    <form onSubmit={handleSubmit} className="flex flex-col gap-4" noValidate>
      <div className="grid grid-cols-1 gap-4 sm:grid-cols-2">
        <div><label className={tw.label}>Full Name *</label><input name="name" value={form.name} onChange={set} required placeholder="Muhammad Nadeem" className={tw.input} /></div>
        <div><label className={tw.label}>Email *</label><input name="email" type="email" value={form.email} onChange={set} required placeholder="you@example.com" className={tw.input} /></div>
      </div>
      <div className="grid grid-cols-1 gap-4 sm:grid-cols-2">
        <div><label className={tw.label}>Phone</label><input name="phone" value={form.phone} onChange={set} placeholder="+92 300 0000000" className={tw.input} /></div>
        <div>
          <label className={tw.label}>Service</label>
          <select name="service" value={form.service} onChange={set} className={tw.input}>
            <option value="">Select a service</option>
            {SERVICES.map(s => <option key={s} value={s}>{s}</option>)}
          </select>
        </div>
      </div>
      <div><label className={tw.label}>Message *</label><textarea name="message" value={form.message} onChange={set} required rows={5} placeholder="Tell us about your project…" className={cn(tw.input, 'resize-none')} /></div>
      <button type="submit" disabled={loading} className={tw.btnPrimary}>
        {loading ? <><Loader2 size={15} className="animate-spin" /> Sending…</> : <><Send size={15} /> Send Message</>}
      </button>
    </form>
  );
}
