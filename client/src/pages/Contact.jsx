import { useState } from 'react';
import { Phone, Mail, MapPin, MessageCircle, Map, Send } from 'lucide-react';
import toast from 'react-hot-toast';
import PageHeader from '../components/PageHeader';

const Contact = () => {
  const [form, setForm] = useState({ name: '', email: '', phone: '', message: '' });

  const handleSubmit = (e) => {
    e.preventDefault();
    if (!form.name || !form.message) {
      toast.error('Please fill in name and message');
      return;
    }
    toast.success('Message sent! We will get back to you soon.');
    setForm({ name: '', email: '', phone: '', message: '' });
  };

  return (
    <div className="page-container py-8 md:py-10">
      <PageHeader
        eyebrow="Support"
        title="Contact Us"
        subtitle="Have questions? We are here to help — reach out anytime."
      />

      <div className="grid gap-8 lg:grid-cols-5">
        <div className="card lg:col-span-3 !p-6 md:!p-8">
          <h2 className="text-lg font-bold text-slate-900">Send us a Message</h2>
          <p className="mt-1 text-sm text-slate-500">We typically respond within 24 hours</p>
          <form onSubmit={handleSubmit} className="mt-6 space-y-4">
            <div className="grid gap-4 sm:grid-cols-2">
              <div>
                <label className="form-label">Name *</label>
                <input
                  type="text"
                  value={form.name}
                  onChange={(e) => setForm({ ...form, name: e.target.value })}
                  className="input-field"
                  placeholder="Your name"
                />
              </div>
              <div>
                <label className="form-label">Phone</label>
                <input
                  type="tel"
                  value={form.phone}
                  onChange={(e) => setForm({ ...form, phone: e.target.value })}
                  className="input-field"
                  placeholder="98XXXXXXXX"
                />
              </div>
            </div>
            <div>
              <label className="form-label">Email</label>
              <input
                type="email"
                value={form.email}
                onChange={(e) => setForm({ ...form, email: e.target.value })}
                className="input-field"
                placeholder="your@email.com"
              />
            </div>
            <div>
              <label className="form-label">Message *</label>
              <textarea
                value={form.message}
                onChange={(e) => setForm({ ...form, message: e.target.value })}
                className="input-field"
                rows={4}
                placeholder="How can we help?"
              />
            </div>
            <button type="submit" className="btn-primary w-full sm:w-auto">
              <Send className="h-4 w-4" /> Send Message
            </button>
          </form>
        </div>

        <div className="space-y-5 lg:col-span-2">
          <div className="card !p-6">
            <h2 className="text-lg font-bold text-slate-900">Get in Touch</h2>
            <ul className="mt-5 space-y-4">
              {[
                { icon: Phone, label: 'Phone', value: '+977 9804811249', color: 'bg-brand-blue-light text-brand-blue' },
                { icon: Mail, label: 'Email', value: 'bipinydv0048@gmail.com', color: 'bg-brand-green-light text-brand-green' },
                { icon: MapPin, label: 'Address', value: 'New Baneshwor, Kathmandu, Nepal', color: 'bg-brand-yellow-light text-amber-600' },
              ].map((item) => (
                <li key={item.label} className="flex items-center gap-4">
                  <div className={`flex h-11 w-11 shrink-0 items-center justify-center rounded-xl ${item.color}`}>
                    <item.icon className="h-5 w-5" />
                  </div>
                  <div>
                    <p className="text-xs font-medium uppercase tracking-wide text-slate-400">{item.label}</p>
                    <p className="font-medium text-slate-800">{item.value}</p>
                  </div>
                </li>
              ))}
            </ul>
          </div>

          <div className="card !p-6">
            <h2 className="text-lg font-bold text-slate-900">Order via Chat</h2>
            <p className="mt-1 text-sm text-slate-500">Prefer WhatsApp or Viber?</p>
            <div className="mt-4 flex flex-col gap-3 sm:flex-row">
              <button className="flex flex-1 items-center justify-center gap-2 rounded-2xl bg-[#25D366] px-5 py-3 text-sm font-semibold text-white transition-transform hover:-translate-y-0.5">
                <MessageCircle className="h-5 w-5" /> WhatsApp
              </button>
              <button className="flex flex-1 items-center justify-center gap-2 rounded-2xl bg-[#7360F2] px-5 py-3 text-sm font-semibold text-white transition-transform hover:-translate-y-0.5">
                <MessageCircle className="h-5 w-5" /> Viber
              </button>
            </div>
          </div>

          <div className="card overflow-hidden !p-0">
            <div className="flex h-44 items-center justify-center bg-gradient-to-br from-slate-100 to-slate-50">
              <div className="text-center text-slate-400">
                <Map className="mx-auto h-10 w-10" />
                <p className="mt-2 text-sm font-medium text-slate-600">New Baneshwor, Kathmandu</p>
              </div>
            </div>
          </div>
        </div>
      </div>
    </div>
  );
};

export default Contact;
