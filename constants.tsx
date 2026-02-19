
import { Testimonial, Specialization, ClientProfile } from './types';

export const SPECIALIZATIONS: Specialization[] = [
  {
    title: "Executive Career Strategy",
    description: "Structured advancement and architectural planning for senior-level career trajectory."
  },
  {
    title: "Leadership Positioning",
    description: "Refining professional narratives to align with high-stakes market expectations."
  },
  {
    title: "Executive Documentation",
    description: "Strategic development of resumes, biographies, and digital footprints for the C-suite."
  },
  {
    title: "Role Navigation",
    description: "Discrete advisory for interview strategy and complex senior-level offer negotiation."
  },
  {
    title: "Strategic Transitions",
    description: "Evidence-informed guidance for navigating shifts across sectors and enterprises."
  }
];

export const TESTIMONIALS: Testimonial[] = [
  {
    id: "1",
    name: "Alistair Thorne",
    title: "CEO, Global Financial Services",
    quote: "Renae's approach is marked by a rare combination of strategic rigor and profound discretion. Her guidance during my transition was instrumental.",
    imageUrl: "https://images.unsplash.com/photo-1507003211169-0a1dd7228f2d?q=80&w=400&h=500&auto=format&fit=crop"
  },
  {
    id: "2",
    name: "Elena Rodriguez",
    title: "Chief Operations Officer, Tech Logistics",
    quote: "She does not coach; she advises. The distinction is clear in the results: market-aligned positioning that yielded immediate credibility.",
    imageUrl: "https://images.unsplash.com/photo-1494790108377-be9c29b29330?q=80&w=400&h=500&auto=format&fit=crop"
  },
  {
    id: "3",
    name: "Dr. Marcus Chen",
    title: "Executive Director, Public Health Sector",
    quote: "A master of professional narrative. Renae helped me synthesize complex achievements into a compelling leadership proposition.",
    imageUrl: "https://images.unsplash.com/photo-1472099645785-5658abf4ff4e?q=80&w=400&h=500&auto=format&fit=crop"
  },
  {
    id: "4",
    name: "Sarah Jenkins",
    title: "Partner, Private Equity Firm",
    quote: "Strategic, direct, and incredibly effective. Her ability to navigate high-stakes environments is unparalleled in the advisory space.",
    imageUrl: "https://images.unsplash.com/photo-1573496359142-b8d87734a5a2?q=80&w=400&h=500&auto=format&fit=crop"
  },
  {
    id: "5",
    name: "Robert MacIntyre",
    title: "Board Director, Multinational Retail",
    quote: "The value proposition was clear from day one. Renae provides a bespoke framework that respects the complexity of senior roles.",
    imageUrl: "https://images.unsplash.com/photo-1519085360753-af0119f7cbe7?q=80&w=400&h=500&auto=format&fit=crop"
  },
  {
    id: "6",
    name: "Julianne Vane",
    title: "VP of Strategy, Global Non-Profit",
    quote: "Renae is a strategic ally. Her commitment to outcomes and intellectual collaboration sets her apart from traditional services.",
    imageUrl: "https://images.unsplash.com/photo-1580489944761-15a19d654956?q=80&w=400&h=500&auto=format&fit=crop"
  }
];

export const CLIENT_PROFILES: ClientProfile[] = [
  { id: "c1", industry: "Private Equity", role: "Managing Director", imageUrl: "https://images.unsplash.com/photo-1560250097-0b93528c311a?q=80&w=800&h=1000&auto=format&fit=crop" },
  { id: "c2", industry: "Public Sector", role: "Deputy Minister", imageUrl: "https://images.unsplash.com/photo-1551836022-d5d88e9218df?q=80&w=800&h=1000&auto=format&fit=crop" },
  { id: "c3", industry: "Technology", role: "Chief Technology Officer", imageUrl: "https://images.unsplash.com/photo-1500648767791-00dcc994a43e?q=80&w=800&h=1000&auto=format&fit=crop" },
  { id: "c4", industry: "Healthcare", role: "Senior Medical Advisor", imageUrl: "https://images.unsplash.com/photo-1559839734-2b71f1e3c770?q=80&w=800&h=1000&auto=format&fit=crop" }
];
