
import React, { useState } from 'react';
import { Menu, X, ChevronRight, Mail, Phone, MapPin, ExternalLink } from 'lucide-react';
import { SPECIALIZATIONS, TESTIMONIALS, CLIENT_PROFILES } from './constants';

const App: React.FC = () => {
  const [isMenuOpen, setIsMenuOpen] = useState(false);

  return (
    <div className="min-h-screen selection:bg-navy selection:text-white">
      {/* Navigation */}
      <nav className="fixed w-full z-50 bg-ivory/95 border-b border-gray-100 backdrop-blur-sm">
        <div className="max-w-7xl mx-auto px-6 lg:px-12 py-6 flex justify-between items-center">
          <div className="flex flex-col">
            <span className="serif text-xl font-semibold tracking-tight text-navy uppercase">Renae Bateman</span>
            <span className="text-[10px] uppercase tracking-widest text-gray-500 font-medium">Executive Advisory</span>
          </div>

          <div className="hidden md:flex space-x-12 text-[11px] uppercase tracking-widest font-medium text-gray-600">
            <a href="#profile" className="hover:text-navy transition-colors">Profile</a>
            <a href="#specializations" className="hover:text-navy transition-colors">Specializations</a>
            <a href="#methodology" className="hover:text-navy transition-colors">Methodology</a>
            <a href="#outcomes" className="hover:text-navy transition-colors">Outcomes</a>
            <a href="#inquiry" className="hover:text-navy transition-colors">Inquiry</a>
          </div>

          <button onClick={() => setIsMenuOpen(!isMenuOpen)} className="md:hidden text-navy">
            {isMenuOpen ? <X size={24} /> : <Menu size={24} />}
          </button>
        </div>
      </nav>

      {/* Mobile Menu */}
      {isMenuOpen && (
        <div className="fixed inset-0 z-40 bg-ivory pt-24 px-6 md:hidden">
          <div className="flex flex-col space-y-8 text-lg uppercase tracking-widest font-light text-charcoal">
            <a href="#profile" onClick={() => setIsMenuOpen(false)}>Profile</a>
            <a href="#specializations" onClick={() => setIsMenuOpen(false)}>Specializations</a>
            <a href="#methodology" onClick={() => setIsMenuOpen(false)}>Methodology</a>
            <a href="#outcomes" onClick={() => setIsMenuOpen(false)}>Outcomes</a>
            <a href="#inquiry" onClick={() => setIsMenuOpen(false)}>Inquiry</a>
          </div>
        </div>
      )}

      {/* 1. Executive Cover */}
      <section className="relative h-screen flex items-center justify-center bg-ivory overflow-hidden pt-20">
        <div className="absolute inset-0 opacity-[0.03] pointer-events-none bg-[url('https://www.transparenttextures.com/patterns/cubes.png')]"></div>
        <div className="max-w-4xl mx-auto text-center px-6 z-10">
          <h1 className="text-4xl md:text-6xl lg:text-7xl serif leading-tight mb-8 text-navy">
            Strategic Career Architecture <br className="hidden md:block" />
            <span className="italic font-normal">for Senior Leadership</span>
          </h1>
          <p className="text-lg md:text-xl text-gray-600 max-w-2xl mx-auto font-light leading-relaxed mb-12">
            Discreet advisory for senior professionals navigating growth, transition, and executive positioning within corporate and private enterprise.
          </p>
          <div className="flex flex-col sm:flex-row items-center justify-center gap-6">
            <a href="#inquiry" className="bg-navy text-white px-10 py-4 text-xs uppercase tracking-widest font-semibold hover:bg-charcoal transition-all">
              Private Inquiry
            </a>
          </div>
        </div>
      </section>

      {/* 2. Professional Profile */}
      <section id="profile" className="py-24 md:py-32 bg-white">
        <div className="max-w-7xl mx-auto px-6 lg:px-12">
          <div className="grid md:grid-cols-12 gap-16 items-center">
            <div className="md:col-span-5">
              <div className="relative group">
                {/* Note: In a real implementation, this would be the provided image of Renae Bateman */}
                <img 
                  src="https://images.unsplash.com/photo-1573496359142-b8d87734a5a2?q=80&w=800&h=1000&auto=format&fit=crop" 
                  alt="Renae Bateman" 
                  className="w-full aspect-[4/5] object-cover grayscale brightness-90 contrast-110"
                />
                <div className="absolute -bottom-6 -right-6 w-32 h-32 border-r border-b border-navy/20"></div>
              </div>
            </div>
            <div className="md:col-span-7">
              <span className="text-xs uppercase tracking-[0.3em] text-gray-400 font-semibold mb-6 block">Executive Profile</span>
              <h2 className="text-3xl md:text-4xl serif mb-8 text-navy">Renae Bateman</h2>
              <div className="space-y-6 text-gray-600 leading-relaxed font-light">
                <p className="text-xl italic serif text-charcoal">
                  "Leadership positioning is not about visibility; it is about strategic alignment and perceived market value."
                </p>
                <p>
                  As an Executive Career Strategist and Leadership Advisor, Renae Bateman provides bespoke advisory for senior leaders navigating complex professional landscapes. With extensive experience across corporate, nonprofit, and public sector environments, she specializes in the architecture of high-level career transitions.
                </p>
                <p>
                  Her approach is characterized by absolute discretion and strategic depth, focusing on market-aligned positioning and long-term professional narrative development. Renae operates as a strategic ally to the C-suite, ensuring that every move is deliberate, evidence-informed, and aligned with overarching leadership objectives.
                </p>
              </div>
            </div>
          </div>
        </div>
      </section>

      {/* 3. Advisory Specializations */}
      <section id="specializations" className="py-24 md:py-32 bg-ivory">
        <div className="max-w-7xl mx-auto px-6 lg:px-12">
          <div className="mb-20 text-center">
            <span className="text-xs uppercase tracking-[0.3em] text-gray-400 font-semibold mb-4 block">Core Competencies</span>
            <h2 className="text-3xl md:text-5xl serif text-navy">Advisory Specializations</h2>
          </div>
          <div className="grid sm:grid-cols-2 lg:grid-cols-3 gap-12">
            {SPECIALIZATIONS.map((spec, idx) => (
              <div key={idx} className="bg-white p-10 border border-gray-100 hover:border-navy/10 transition-colors">
                <div className="w-8 h-px bg-navy/30 mb-8"></div>
                <h3 className="text-xl serif mb-4 text-navy">{spec.title}</h3>
                <p className="text-sm text-gray-500 leading-relaxed font-light">{spec.description}</p>
              </div>
            ))}
          </div>
        </div>
      </section>

      {/* 4. Advisory Methodology */}
      <section id="methodology" className="py-24 md:py-32 bg-navy text-white">
        <div className="max-w-7xl mx-auto px-6 lg:px-12">
          <div className="grid md:grid-cols-2 gap-20 items-center">
            <div>
              <span className="text-xs uppercase tracking-[0.3em] text-gray-400 font-semibold mb-6 block">Operational Framework</span>
              <h2 className="text-3xl md:text-5xl serif mb-10">Bespoke Advisory <br />Methodology</h2>
              <div className="space-y-12">
                <div className="flex gap-6">
                  <span className="serif text-2xl italic text-gray-500">01</span>
                  <div>
                    <h4 className="text-lg uppercase tracking-widest font-semibold mb-2">Discovery & Diagnostics</h4>
                    <p className="text-sm text-gray-400 font-light leading-relaxed">High-level audit of existing positioning, market standing, and strategic objectives.</p>
                  </div>
                </div>
                <div className="flex gap-6">
                  <span className="serif text-2xl italic text-gray-500">02</span>
                  <div>
                    <h4 className="text-lg uppercase tracking-widest font-semibold mb-2">Strategic Architecture</h4>
                    <p className="text-sm text-gray-400 font-light leading-relaxed">Development of a market-aligned professional narrative and alignment framework.</p>
                  </div>
                </div>
                <div className="flex gap-6">
                  <span className="serif text-2xl italic text-gray-500">03</span>
                  <div>
                    <h4 className="text-lg uppercase tracking-widest font-semibold mb-2">Deployment & Execution</h4>
                    <p className="text-sm text-gray-400 font-light leading-relaxed">Controlled execution of positioning across key channels and discrete networking spheres.</p>
                  </div>
                </div>
              </div>
            </div>
            <div className="relative">
              <img 
                src="https://images.unsplash.com/photo-1497366216548-37526070297c?q=80&w=1200&auto=format&fit=crop" 
                alt="Executive Boardroom" 
                className="w-full h-[600px] object-cover grayscale opacity-60"
              />
              <div className="absolute inset-0 border border-white/10 m-6"></div>
            </div>
          </div>
        </div>
      </section>

      {/* 5. Client Impact & Outcomes */}
      <section id="outcomes" className="py-24 md:py-32 bg-white">
        <div className="max-w-7xl mx-auto px-6 lg:px-12 text-center">
          <div className="max-w-3xl mx-auto">
            <span className="text-xs uppercase tracking-[0.3em] text-gray-400 font-semibold mb-4 block">Measurable Impact</span>
            <h2 className="text-3xl md:text-4xl serif text-navy mb-16">Engagement Outcomes</h2>
            <div className="grid grid-cols-2 md:grid-cols-4 gap-12 text-left">
              <div>
                <span className="block text-4xl serif text-navy mb-2">94%</span>
                <span className="text-xs uppercase tracking-widest text-gray-500 font-medium">Strategic Role Alignment</span>
              </div>
              <div>
                <span className="block text-4xl serif text-navy mb-2">80+</span>
                <span className="text-xs uppercase tracking-widest text-gray-500 font-medium">Board Placements</span>
              </div>
              <div>
                <span className="block text-4xl serif text-navy mb-2">12</span>
                <span className="text-xs uppercase tracking-widest text-gray-500 font-medium">Avg. Weeks to Transition</span>
              </div>
              <div>
                <span className="block text-4xl serif text-navy mb-2">∞</span>
                <span className="text-xs uppercase tracking-widest text-gray-500 font-medium">Lifetime Advisory Value</span>
              </div>
            </div>
            <p className="mt-20 text-gray-500 font-light leading-relaxed italic">
              Results are consistent with high-trust engagements and reflect the intellectual collaboration required at the executive level.
            </p>
          </div>
        </div>
      </section>

      {/* 6. Executive Testimonials */}
      <section className="py-24 md:py-32 bg-ivory">
        <div className="max-w-7xl mx-auto px-6 lg:px-12">
          <div className="mb-20">
            <span className="text-xs uppercase tracking-[0.3em] text-gray-400 font-semibold mb-4 block">Testimonials</span>
            <h2 className="text-3xl md:text-4xl serif text-navy">Peer Perspectives</h2>
          </div>
          <div className="grid md:grid-cols-2 lg:grid-cols-3 gap-12">
            {TESTIMONIALS.map((t) => (
              <div key={t.id} className="bg-white p-8 border border-gray-100 flex flex-col justify-between">
                <div>
                  <div className="flex items-center gap-4 mb-8">
                    <img src={t.imageUrl} alt={t.name} className="w-12 h-12 rounded-full grayscale object-cover" />
                    <div className="flex flex-col">
                      <span className="text-sm font-semibold text-navy uppercase tracking-widest">{t.name}</span>
                      <span className="text-[10px] text-gray-400 font-medium uppercase tracking-wider">{t.title}</span>
                    </div>
                  </div>
                  <p className="text-sm text-gray-500 leading-relaxed font-light italic">"{t.quote}"</p>
                </div>
              </div>
            ))}
          </div>
        </div>
      </section>

      {/* 7. Client Portfolio Gallery */}
      <section className="py-24 md:py-32 bg-white overflow-hidden">
        <div className="max-w-7xl mx-auto px-6 lg:px-12">
          <div className="mb-20 text-center">
            <span className="text-xs uppercase tracking-[0.3em] text-gray-400 font-semibold mb-4 block">Gallery</span>
            <h2 className="text-3xl md:text-4xl serif text-navy">Strategic Collaborations</h2>
          </div>
          <div className="grid md:grid-cols-4 gap-6">
            {CLIENT_PROFILES.map((client) => (
              <div key={client.id} className="group relative aspect-[3/4] overflow-hidden bg-gray-100">
                <img 
                  src={client.imageUrl} 
                  alt={client.role} 
                  className="w-full h-full object-cover grayscale transition-transform duration-700 group-hover:scale-105" 
                />
                <div className="absolute inset-0 bg-navy/60 opacity-0 group-hover:opacity-100 transition-opacity duration-500 flex flex-col justify-end p-8">
                  <span className="text-white text-[10px] uppercase tracking-widest font-semibold mb-2">{client.industry}</span>
                  <span className="text-white serif text-lg">{client.role}</span>
                </div>
              </div>
            ))}
          </div>
        </div>
      </section>

      {/* 8. Team Spirit & Client Experience */}
      <section className="py-24 md:py-32 bg-charcoal text-white">
        <div className="max-w-5xl mx-auto px-6 lg:px-12 text-center">
          <span className="text-xs uppercase tracking-[0.3em] text-gray-500 font-semibold mb-8 block">Engagement Philosophy</span>
          <h2 className="text-3xl md:text-5xl serif mb-12">A Strategic Alliance</h2>
          <p className="text-lg text-gray-400 font-light leading-relaxed max-w-3xl mx-auto">
            Engagements with Renae are positioned as intellectual partnerships. We operate with a shared commitment to outcomes, moving beyond transactional coaching to deep, strategic collaboration that respects the nuance of your professional standing.
          </p>
          <div className="mt-16 h-px w-24 bg-gray-700 mx-auto"></div>
        </div>
      </section>

      {/* 9. Professional Standards */}
      <section className="py-24 md:py-32 bg-white border-b border-gray-100">
        <div className="max-w-7xl mx-auto px-6 lg:px-12">
          <div className="grid md:grid-cols-3 gap-16">
            <div>
              <h4 className="text-xs uppercase tracking-widest font-bold text-navy mb-6">Integrity & Discretion</h4>
              <p className="text-sm text-gray-500 font-light leading-relaxed">
                Absolute confidentiality is the cornerstone of our practice. Senior leadership navigation requires a vault-like approach to data and intentions.
              </p>
            </div>
            <div>
              <h4 className="text-xs uppercase tracking-widest font-bold text-navy mb-6">Strategic Rigor</h4>
              <p className="text-sm text-gray-500 font-light leading-relaxed">
                Every advisory recommendation is rooted in market intelligence and evidence-informed strategy, ensuring your positioning is defensible and potent.
              </p>
            </div>
            <div>
              <h4 className="text-xs uppercase tracking-widest font-bold text-navy mb-6">Advancement Focus</h4>
              <p className="text-sm text-gray-500 font-light leading-relaxed">
                We measure success by your strategic alignment and career architecture progress. Our commitment is to your measurable long-term advancement.
              </p>
            </div>
          </div>
        </div>
      </section>

      {/* 10. Private Advisory Inquiry */}
      <section id="inquiry" className="py-24 md:py-40 bg-ivory">
        <div className="max-w-4xl mx-auto px-6 text-center">
          <span className="text-xs uppercase tracking-[0.3em] text-gray-400 font-semibold mb-6 block">Inquiry</span>
          <h2 className="text-3xl md:text-5xl serif text-navy mb-12">Contact Advisory</h2>
          <p className="text-lg text-gray-600 font-light mb-16 leading-relaxed">
            Private advisory inquiries are welcomed from senior professionals seeking strategic career positioning and leadership narrative development.
          </p>
          
          <div className="bg-white p-12 border border-gray-100 shadow-sm max-w-2xl mx-auto">
            <form className="space-y-8 text-left">
              <div className="grid md:grid-cols-2 gap-8">
                <div className="space-y-2">
                  <label className="text-[10px] uppercase tracking-widest text-gray-400 font-bold">Full Name</label>
                  <input type="text" className="w-full border-b border-gray-200 py-2 focus:outline-none focus:border-navy transition-colors bg-transparent font-light" placeholder="e.g. Alistair Thorne" />
                </div>
                <div className="space-y-2">
                  <label className="text-[10px] uppercase tracking-widest text-gray-400 font-bold">Email Address</label>
                  <input type="email" className="w-full border-b border-gray-200 py-2 focus:outline-none focus:border-navy transition-colors bg-transparent font-light" placeholder="professional@email.com" />
                </div>
              </div>
              <div className="space-y-2">
                <label className="text-[10px] uppercase tracking-widest text-gray-400 font-bold">Current Role / Organization</label>
                <input type="text" className="w-full border-b border-gray-200 py-2 focus:outline-none focus:border-navy transition-colors bg-transparent font-light" />
              </div>
              <div className="space-y-2">
                <label className="text-[10px] uppercase tracking-widest text-gray-400 font-bold">Nature of Inquiry</label>
                <textarea rows={4} className="w-full border-b border-gray-200 py-2 focus:outline-none focus:border-navy transition-colors bg-transparent font-light resize-none" placeholder="Strategic career transition, leadership positioning, board advisory..."></textarea>
              </div>
              <button className="w-full bg-navy text-white text-[11px] uppercase tracking-[0.3em] py-5 font-bold hover:bg-charcoal transition-all">
                Submit Private Inquiry
              </button>
            </form>
          </div>
        </div>
      </section>

      {/* Footer */}
      <footer className="py-20 bg-navy text-gray-400">
        <div className="max-w-7xl mx-auto px-6 lg:px-12 flex flex-col md:flex-row justify-between items-center gap-12">
          <div className="flex flex-col items-center md:items-start">
            <span className="serif text-white text-xl font-semibold uppercase tracking-tight mb-1">Renae Bateman</span>
            <span className="text-[10px] uppercase tracking-widest font-medium">Executive Career Strategist</span>
          </div>
          
          <div className="flex space-x-12 text-[10px] uppercase tracking-widest font-semibold">
            <a href="mailto:advisory@renaebateman.com" className="hover:text-white flex items-center gap-2">
              <Mail size={12} /> Email
            </a>
            <a href="https://linkedin.com" target="_blank" className="hover:text-white flex items-center gap-2">
              <ExternalLink size={12} /> LinkedIn
            </a>
          </div>

          <p className="text-[10px] uppercase tracking-widest">
            © {new Date().getFullYear()} Renae Bateman. All Rights Reserved.
          </p>
        </div>
      </footer>
    </div>
  );
};

export default App;
