import { useState } from "react";
import { Building2, MapPin, Phone, Mail, Hash, Check } from "lucide-react";

export default function OnboardingSchool() {
  const [formData, setFormData] = useState({
    schoolName: "",
    address: "",
    phone: "",
    pincode: "",
    email: "",
    city: "",
    state: "",
    schoolCode: ""
  });
  const [submitted, setSubmitted] = useState(false);

  const handleChange = (e) => setFormData({ ...formData, [e.target.name]: e.target.value });

  const handleSubmit = (e) => {
    e.preventDefault();
    console.log("Onboarding request submitted:", formData);
    setSubmitted(true);
    setTimeout(() => setSubmitted(false), 3000);
    setFormData({ schoolName: "", address: "", phone: "", pincode: "", email: "", city: "", state: "", schoolCode: "" });
  };

  return (
    <div className="max-w-3xl mx-auto py-8">
      <div className="mb-8">
        <h1 className="text-3xl font-bold text-text-main md:text-4xl">Onboard New School</h1>
        <p className="mt-2 text-text-muted">Fill out the form below to register a new school in the ERP system.</p>
      </div>

      <div className="card p-6 md:p-8">
        {submitted ? (
          <div className="flex flex-col items-center justify-center py-12 text-center">
            <div className="size-16 bg-emerald-100 dark:bg-emerald-500/20 text-emerald-600 dark:text-emerald-400 rounded-full flex items-center justify-center mb-4">
              <Check size={32} />
            </div>
            <h2 className="text-2xl font-bold text-text-main mb-2">Request Submitted!</h2>
            <p className="text-text-muted">The school onboarding request has been sent for approval.</p>
          </div>
        ) : (
          <form onSubmit={handleSubmit} className="space-y-6">
            <div className="grid grid-cols-1 md:grid-cols-2 gap-6">
              <div className="space-y-2 md:col-span-2">
                <label className="text-sm font-semibold text-text-main">School Name</label>
                <div className="relative">
                  <div className="absolute inset-y-0 left-0 pl-3 flex items-center pointer-events-none text-text-muted">
                    <Building2 size={18} />
                  </div>
                  <input required name="schoolName" value={formData.schoolName} onChange={handleChange} className="w-full pl-10 pr-4 py-2.5 bg-surface border border-border-subtle rounded-xl text-text-main focus:ring-2 focus:ring-primary focus:border-primary outline-none transition-all" placeholder="Enter full school name" />
                </div>
              </div>

              <div className="space-y-2">
                <label className="text-sm font-semibold text-text-main">Email Address</label>
                <div className="relative">
                  <div className="absolute inset-y-0 left-0 pl-3 flex items-center pointer-events-none text-text-muted">
                    <Mail size={18} />
                  </div>
                  <input required type="email" name="email" value={formData.email} onChange={handleChange} className="w-full pl-10 pr-4 py-2.5 bg-surface border border-border-subtle rounded-xl text-text-main focus:ring-2 focus:ring-primary outline-none transition-all" placeholder="school@example.com" />
                </div>
              </div>

              <div className="space-y-2">
                <label className="text-sm font-semibold text-text-main">Phone Number</label>
                <div className="relative">
                  <div className="absolute inset-y-0 left-0 pl-3 flex items-center pointer-events-none text-text-muted">
                    <Phone size={18} />
                  </div>
                  <input required type="tel" name="phone" value={formData.phone} onChange={handleChange} className="w-full pl-10 pr-4 py-2.5 bg-surface border border-border-subtle rounded-xl text-text-main focus:ring-2 focus:ring-primary outline-none transition-all" placeholder="+91 98765 43210" />
                </div>
              </div>

              <div className="space-y-2 md:col-span-2">
                <label className="text-sm font-semibold text-text-main">Address</label>
                <div className="relative">
                  <div className="absolute top-3 left-3 flex items-start pointer-events-none text-text-muted">
                    <MapPin size={18} />
                  </div>
                  <textarea required name="address" value={formData.address} onChange={handleChange} rows="3" className="w-full pl-10 pr-4 py-2.5 bg-surface border border-border-subtle rounded-xl text-text-main focus:ring-2 focus:ring-primary outline-none transition-all resize-none" placeholder="Complete street address" />
                </div>
              </div>

              <div className="space-y-2">
                <label className="text-sm font-semibold text-text-main">City</label>
                <input required name="city" value={formData.city} onChange={handleChange} className="w-full px-4 py-2.5 bg-surface border border-border-subtle rounded-xl text-text-main focus:ring-2 focus:ring-primary outline-none transition-all" placeholder="City" />
              </div>

              <div className="space-y-2">
                <label className="text-sm font-semibold text-text-main">State</label>
                <input required name="state" value={formData.state} onChange={handleChange} className="w-full px-4 py-2.5 bg-surface border border-border-subtle rounded-xl text-text-main focus:ring-2 focus:ring-primary outline-none transition-all" placeholder="State" />
              </div>

              <div className="space-y-2">
                <label className="text-sm font-semibold text-text-main">Pincode</label>
                <input required name="pincode" value={formData.pincode} onChange={handleChange} className="w-full px-4 py-2.5 bg-surface border border-border-subtle rounded-xl text-text-main focus:ring-2 focus:ring-primary outline-none transition-all" placeholder="e.g. 400001" />
              </div>

              <div className="space-y-2">
                <label className="text-sm font-semibold text-text-main">School Code</label>
                <div className="relative">
                  <div className="absolute inset-y-0 left-0 pl-3 flex items-center pointer-events-none text-text-muted">
                    <Hash size={18} />
                  </div>
                  <input required name="schoolCode" value={formData.schoolCode} onChange={handleChange} className="w-full pl-10 pr-4 py-2.5 bg-surface border border-border-subtle rounded-xl text-text-main focus:ring-2 focus:ring-primary outline-none transition-all" placeholder="e.g. GW4501" />
                </div>
              </div>
            </div>

            <div className="pt-4 mt-6 border-t border-border-subtle flex justify-end">
              <button type="submit" className="bg-primary hover:bg-primary-hover text-white font-medium py-2.5 px-6 rounded-xl shadow-lg shadow-primary/30 transition-all transform hover:scale-[1.02]">
                Submit Request
              </button>
            </div>
          </form>
        )}
      </div>
    </div>
  );
}
