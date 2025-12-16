import React from 'react';
import { Calendar, Clock, DollarSign, Video, PlayCircle, ArrowRight } from 'lucide-react';

export const WebinarDetails: React.FC = () => {
  return (
    <div className="py-24 px-6 max-w-7xl mx-auto border-t border-white/10">
      <div className="flex flex-col md:flex-row md:items-end justify-between mb-16 border-b border-white/10 pb-8">
        <h2 className="text-4xl md:text-5xl font-serif text-white">System Protocol</h2>
        <span className="font-mono text-yellow-500 text-xs mt-4 md:mt-0">// DETAILS_LOG_01</span>
      </div>
      
      <div className="grid grid-cols-1 md:grid-cols-4 gap-0 border border-white/10 divide-y md:divide-y-0 md:divide-x divide-white/10 mb-24">
        {[
          { icon: Calendar, label: "DATE", value: "DEC 18, 2025" },
          { icon: Clock, label: "TIME", value: "14:00 EST" },
          { icon: Clock, label: "DURATION", value: "60 MIN" },
          { icon: DollarSign, label: "COST", value: "0.00 USD" }
        ].map((item, i) => (
          <div key={i} className="p-8 hover:bg-white/5 transition-colors group cursor-default">
            <item.icon className="w-5 h-5 text-slate-500 mb-4 group-hover:text-yellow-500 transition-colors" />
            <h4 className="text-xs font-mono text-slate-500 mb-1 tracking-wider">{item.label}</h4>
            <p className="text-white font-bold text-lg">{item.value}</p>
          </div>
        ))}
      </div>

      <div className="grid grid-cols-1 lg:grid-cols-2 gap-16">
        <div>
           <h3 className="text-2xl font-serif text-white mb-8">Expected Outputs:</h3>
           <ul className="space-y-0 border-t border-white/10">
             {[
               "Live pattern recognition logic",
               "Gemini 2.5 Flash Image stress test",
               "Access to 'Pattern Breaker' source",
               "Expert Q&A dump",
               "Replay binary access"
             ].map((item, i) => (
               <li key={i} className="flex items-center justify-between text-slate-300 py-4 border-b border-white/10 font-mono text-sm hover:text-white transition-colors cursor-default group">
                 <span>{`0${i+1} // ${item}`}</span>
                 <ArrowRight className="w-4 h-4 opacity-0 group-hover:opacity-100 text-yellow-500 transition-opacity" />
               </li>
             ))}
           </ul>
        </div>
        
        <div className="border border-white/10 p-8 flex flex-col justify-between min-h-[300px] hover:border-yellow-500/50 transition-colors">
            <div>
              <div className="flex items-center space-x-2 text-yellow-500 mb-6">
                <div className="w-2 h-2 bg-yellow-500 rounded-full animate-pulse"></div>
                <span className="font-mono text-xs tracking-widest uppercase">Live Transmission</span>
              </div>
              <h4 className="text-3xl font-serif text-white mb-4">The Reality Check</h4>
              <p className="text-slate-400 font-light leading-relaxed">
                We are stripping away the hype. This is a technical teardown of why the loop happens and how to break it using the new Nano Banana architecture.
              </p>
            </div>
            <div className="mt-8 pt-8 border-t border-white/10 flex justify-between items-end">
               <span className="text-xs font-mono text-slate-600">ID: WEBINAR_RC_25</span>
               <Video className="w-6 h-6 text-white" />
            </div>
        </div>
      </div>
    </div>
  );
};

export const FAQ: React.FC = () => {
  const faqs = [
    { q: "TARGET AUDIENCE?", a: "Anyone questioning the validity of synthetic output." },
    { q: "SKILL ACQUISITION?", a: "Pattern recognition. Loop termination. Truth verification." },
    { q: "FINANCIAL INPUT?", a: "Zero. Access is open." },
    { q: "TEMPORAL CONFLICT?", a: "Async replay available upon registration." },
  ];

  return (
    <div className="py-24 px-6 max-w-4xl mx-auto">
      <div className="text-center mb-16">
        <h2 className="text-3xl font-serif text-white">Query Log</h2>
      </div>
      <div className="space-y-4">
        {faqs.map((faq, i) => (
          <div key={i} className="border border-white/10 p-6 hover:border-white/30 transition-all cursor-default">
            <h4 className="font-mono text-yellow-500 text-sm mb-2 uppercase tracking-wider">
              Query_0{i + 1}: {faq.q}
            </h4>
            <p className="text-white text-lg font-light">
              {faq.a}
            </p>
          </div>
        ))}
      </div>
    </div>
  );
};

interface RegistrationProps {
  onRegister: () => void;
}

export const RegistrationCard: React.FC<RegistrationProps> = ({ onRegister }) => {
  const [email, setEmail] = React.useState("");
  const [registered, setRegistered] = React.useState(false);

  const handleSubmit = (e: React.FormEvent) => {
    e.preventDefault();
    if(email) setRegistered(true);
  };

  return (
    <div className="w-full">
      {/* Zero State Card: No fills, just structure */}
      <div className="border-2 border-white p-8 md:p-12 relative bg-black">
        {/* Decorative corner markers for 'technical' feel */}
        <div className="absolute top-0 left-0 w-4 h-4 border-t-2 border-l-2 border-yellow-500 -mt-0.5 -ml-0.5"></div>
        <div className="absolute top-0 right-0 w-4 h-4 border-t-2 border-r-2 border-yellow-500 -mt-0.5 -mr-0.5"></div>
        <div className="absolute bottom-0 left-0 w-4 h-4 border-b-2 border-l-2 border-yellow-500 -mb-0.5 -ml-0.5"></div>
        <div className="absolute bottom-0 right-0 w-4 h-4 border-b-2 border-r-2 border-yellow-500 -mb-0.5 -mr-0.5"></div>

        {!registered ? (
          <form onSubmit={handleSubmit} className="space-y-8">
            <div className="flex items-center justify-between border-b border-white/10 pb-6">
               <h3 className="text-3xl font-serif text-white">Secure Access</h3>
               <Calendar className="w-6 h-6 text-yellow-500" />
            </div>
            
            <div className="space-y-6">
              <div className="space-y-2">
                <label className="text-xs font-mono text-slate-500 uppercase tracking-widest">User Identifier</label>
                <input 
                  type="email" 
                  required
                  placeholder="EMAIL_ADDRESS" 
                  value={email}
                  onChange={(e) => setEmail(e.target.value)}
                  className="w-full bg-transparent border-b border-white/30 py-4 text-xl text-white placeholder-slate-700 focus:outline-none focus:border-yellow-500 font-mono transition-colors rounded-none"
                />
              </div>
              <button 
                type="submit"
                className="w-full bg-white hover:bg-yellow-500 text-black font-bold py-4 px-6 uppercase tracking-widest text-sm transition-all border border-transparent hover:border-black"
              >
                Initiate Registration
              </button>
            </div>
          </form>
        ) : (
          <div className="space-y-8 animate-in fade-in duration-700">
            <div className="border-b border-white/10 pb-6">
              <h3 className="text-3xl font-serif text-white mb-2">Access Granted</h3>
              <p className="font-mono text-green-500 text-sm">CONFIRMATION_SENT</p>
            </div>
            
            <div className="py-4">
               <p className="font-mono text-yellow-500 text-xs mb-4 uppercase tracking-widest">// PRE-SESSION TASK UNLOCKED</p>
               <p className="text-slate-300 text-lg font-light mb-8">
                 Calibrate your expectations. Test the pattern breaker engine now.
               </p>
               <button 
                 onClick={onRegister}
                 className="w-full bg-transparent border border-white text-white hover:bg-white hover:text-black font-bold py-4 px-6 uppercase tracking-widest text-sm flex items-center justify-center transition-all group"
               >
                 <PlayCircle className="w-5 h-5 mr-3 group-hover:text-black" />
                 Launch Terminal
               </button>
            </div>
          </div>
        )}
      </div>
    </div>
  );
};
