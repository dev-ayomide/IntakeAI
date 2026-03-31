'use client';

import { useState } from 'react';
import { useRouter } from 'next/navigation';

export default function Home() {
  const router = useRouter();
  const [formData, setFormData] = useState({
    name: '',
    email: '',
    serviceInterest: '',
    budget: ''
  });
  const [isSubmitting, setIsSubmitting] = useState(false);

  const handleSubmit = async (e: React.FormEvent) => {
    e.preventDefault();
    setIsSubmitting(true);

    try {
      const response = await fetch('/api/intake', {
        method: 'POST',
        headers: { 'Content-Type': 'application/json' },
        body: JSON.stringify(formData)
      });

      const data = await response.json();

      if (data.leadId) {
        router.push(`/chat/${data.leadId}`);
      }
    } catch (error) {
      console.error('Error submitting form:', error);
      alert('Something went wrong. Please try again.');
    } finally {
      setIsSubmitting(false);
    }
  };

  return (
    <div className="min-h-screen bg-[#fafafa] mesh-gradient selection:bg-black selection:text-white">
      {/* Header */}
      <header className="fixed top-0 left-0 right-0 z-50 glass border-b border-black/[0.03]">
        <div className="max-w-[1400px] mx-auto px-6 lg:px-10">
          <div className="flex items-center justify-between h-20">
            <div className="flex items-center gap-3">
              <div className="w-8 h-8 bg-black rounded-lg flex items-center justify-center transform hover:rotate-6 transition-transform cursor-pointer shadow-lg shadow-black/5">
                <div className="w-3 h-3 bg-white rounded-sm"></div>
              </div>
              <span className="text-[17px] font-bold tracking-tighter text-black uppercase">IntakeAI</span>
            </div>
            <div className="flex items-center gap-8">
              <a href="#" className="hidden md:block text-[14px] font-semibold text-black/40 hover:text-black transition-colors">Pricing</a>
              <a href="#" className="hidden md:block text-[14px] font-semibold text-black/40 hover:text-black transition-colors">Features</a>
              <a
                href="/dashboard"
                className="text-[13px] font-bold px-5 py-2.5 rounded-full border border-black/10 hover:border-black/20 hover:bg-white transition-all shadow-sm"
              >
                Dashboard
              </a>
            </div>
          </div>
        </div>
      </header>

      {/* Main Content */}
      <main className="max-w-[1400px] mx-auto px-6 lg:px-10 pt-40 pb-20">
        <div className="grid lg:grid-cols-2 gap-20 lg:gap-32 items-start">

          {/* Left Column - Hero */}
          <div className="flex flex-col animate-fade-in">
            <div className="inline-flex items-center gap-2.5 px-4 py-1.5 rounded-full bg-white border border-black/5 text-black/50 text-[12px] font-bold uppercase tracking-widest mb-10 w-fit shadow-sm">
              <span className="flex h-2 w-2 relative">
                <span className="animate-ping absolute inline-flex h-full w-full rounded-full bg-black opacity-20"></span>
                <span className="relative inline-flex rounded-full h-2 w-2 bg-black"></span>
              </span>
              AI-Powered Qualification
            </div>

            <h1 className="text-[48px] md:text-[56px] leading-[1.1] font-bold tracking-[-0.05em] text-black mb-6">
              Qualify leads <br />
              <span className="text-black/20">effortlessly.</span>
            </h1>

            <p className="text-[16px] md:text-[17px] leading-[1.6] text-black/50 max-w-lg mb-12 font-medium">
              We've automated client intake so you can focus on building. 
              Smart conversations that filter noise and find your next best client.
            </p>

            <div className="grid grid-cols-1 md:grid-cols-2 gap-8 max-w-xl">
              <div className="p-1">
                <div className="h-[2px] w-12 bg-black mb-6"></div>
                <h3 className="text-[16px] font-bold mb-3 uppercase tracking-tighter">Instant Response</h3>
                <p className="text-[15px] text-black/40 font-medium">24/7 AI-driven engagement that captures intent before it fades.</p>
              </div>
              <div className="p-1">
                <div className="h-[2px] w-12 bg-black/10 mb-6"></div>
                <h3 className="text-[16px] font-bold mb-3 uppercase tracking-tighter">Budget Verified</h3>
                <p className="text-[15px] text-black/40 font-medium">Auto-filter inquiries based on your target budget & timeline.</p>
              </div>
            </div>
          </div>

          {/* Right Column - Form Card */}
          <div className="lg:sticky lg:top-32 animate-fade-in delay-100">
            <div className="relative">
              {/* Decorative Glow */}
              <div className="absolute -inset-1 bg-gradient-to-tr from-black/0 to-black/10 rounded-[2.5rem] blur-2xl -z-10"></div>
              
              <div className="bg-white rounded-[2rem] p-10 md:p-12 border border-black/[0.05] shadow-[0_24px_48px_-12px_rgba(0,0,0,0.06)] overflow-hidden">
                <div className="absolute top-0 right-0 w-32 h-32 bg-black/[0.02] rounded-full -mr-16 -mt-16"></div>
                
                <div className="relative mb-10">
                  <h2 className="text-[24px] font-bold tracking-tight text-black mb-2">
                    Let's scale together
                  </h2>
                  <p className="text-[14px] text-black/40 font-medium leading-relaxed">
                    Start our intake process to see if we're a good fit for your vision.
                  </p>
                </div>

                <form onSubmit={handleSubmit} className="space-y-6 relative">
                  <div className="grid md:grid-cols-2 gap-6">
                    <div className="space-y-2">
                      <label htmlFor="name" className="text-[12px] font-bold text-black/30 uppercase tracking-widest pl-1">Name</label>
                      <input
                        id="name"
                        type="text"
                        required
                        value={formData.name}
                        onChange={(e) => setFormData({ ...formData, name: e.target.value })}
                        className="w-full h-12 px-5 bg-black/[0.02] border border-transparent rounded-[1rem] text-[14px] text-black font-semibold placeholder:text-black/20 focus:bg-white focus:border-black/5 focus:ring-0 transition-all outline-none"
                        placeholder="Jane Doe"
                      />
                    </div>
                    <div className="space-y-2">
                      <label htmlFor="email" className="text-[12px] font-bold text-black/30 uppercase tracking-widest pl-1">Email</label>
                      <input
                        id="email"
                        type="email"
                        required
                        value={formData.email}
                        onChange={(e) => setFormData({ ...formData, email: e.target.value })}
                        className="w-full h-12 px-5 bg-black/[0.02] border border-transparent rounded-[1rem] text-[14px] text-black font-semibold placeholder:text-black/20 focus:bg-white focus:border-black/5 focus:ring-0 transition-all outline-none"
                        placeholder="jane@company.com"
                      />
                    </div>
                  </div>

                  <div className="space-y-2">
                    <label htmlFor="serviceInterest" className="text-[12px] font-bold text-black/30 uppercase tracking-widest pl-1">Project Details</label>
                    <textarea
                      id="serviceInterest"
                      required
                      rows={3}
                      value={formData.serviceInterest}
                      onChange={(e) => setFormData({ ...formData, serviceInterest: e.target.value })}
                      className="w-full px-5 py-4 bg-black/[0.02] border border-transparent rounded-[1rem] text-[14px] text-black font-semibold placeholder:text-black/20 focus:bg-white focus:border-black/5 focus:ring-0 transition-all outline-none resize-none"
                      placeholder="What are we building?"
                    />
                  </div>

                  <div className="space-y-2">
                    <label htmlFor="budget" className="text-[12px] font-bold text-black/30 uppercase tracking-widest pl-1">Budget</label>
                    <input
                      id="budget"
                      type="text"
                      value={formData.budget}
                      onChange={(e) => setFormData({ ...formData, budget: e.target.value })}
                      className="w-full h-12 px-5 bg-black/[0.02] border border-transparent rounded-[1rem] text-[14px] text-black font-semibold placeholder:text-black/20 focus:bg-white focus:border-black/5 focus:ring-0 transition-all outline-none"
                      placeholder="e.g. $5,000+"
                    />
                  </div>

                  <button
                    type="submit"
                    disabled={isSubmitting}
                    className="w-full h-14 bg-black text-white text-[14px] font-bold rounded-[1.25rem] hover:scale-[1.01] active:scale-[0.99] transition-all shadow-xl shadow-black/10 disabled:opacity-50 disabled:cursor-not-allowed group mt-4 overflow-hidden relative"
                  >
                    <div className="absolute inset-0 bg-white/10 translate-y-full group-hover:translate-y-0 transition-transform duration-300"></div>
                    <span className="relative flex items-center justify-center gap-3">
                      {isSubmitting ? (
                        <>
                          <svg className="animate-spin h-5 w-5" fill="none" viewBox="0 0 24 24">
                            <circle className="opacity-25" cx="12" cy="12" r="10" stroke="currentColor" strokeWidth="4"></circle>
                            <path className="opacity-75" fill="currentColor" d="M4 12a8 8 0 018-8V0C5.373 0 0 5.373 0 12h4zm2 5.291A7.962 7.962 0 014 12H0c0 3.042 1.135 5.824 3 7.938l3-2.647z"></path>
                          </svg>
                          Initializing...
                        </>
                      ) : (
                        <>
                          Start the conversation
                          <svg className="w-5 h-5 group-hover:translate-x-1 transition-transform" fill="none" viewBox="0 0 24 24" stroke="currentColor" strokeWidth={2.5}>
                            <path strokeLinecap="round" strokeLinejoin="round" d="M13 7l5 5m0 0l-5 5m5-5H6" />
                          </svg>
                        </>
                      )}
                    </span>
                  </button>
                </form>

                <div className="mt-10 flex items-center gap-4 py-6 border-t border-black/[0.03]">
                  <div className="flex -space-x-3">
                    {[1,2,3].map(i => (
                      <div key={i} className="w-8 h-8 rounded-full border-2 border-white bg-black/[0.05] flex items-center justify-center overflow-hidden">
                        <div className="w-full h-full bg-gradient-to-br from-black/20 to-black/40"></div>
                      </div>
                    ))}
                  </div>
                  <p className="text-[12px] font-bold text-black/30 uppercase tracking-wider">Trusted by 200+ agencies</p>
                </div>
              </div>
            </div>
          </div>

        </div>
      </main>

      {/* Footer */}
      <footer className="max-w-[1400px] mx-auto px-6 lg:px-10 py-12 border-t border-black/5">
        <div className="flex flex-col md:flex-row justify-between items-center gap-8">
          <p className="text-[13px] font-bold text-black/30 uppercase tracking-widest">© 2026 IntakeAI Systems</p>
          <div className="flex gap-8">
             <a href="#" className="text-[13px] font-bold text-black/30 hover:text-black uppercase tracking-widest transition-colors">Privacy</a>
             <a href="#" className="text-[13px] font-bold text-black/30 hover:text-black uppercase tracking-widest transition-colors">Terms</a>
             <a href="#" className="text-[13px] font-bold text-black/30 hover:text-black uppercase tracking-widest transition-colors">Twitter</a>
          </div>
        </div>
      </footer>
    </div>
  );
}
