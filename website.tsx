import React, { useState, useEffect } from 'react';
import { Shield, Network, Zap, TrendingUp, CheckCircle, AlertTriangle, ChevronRight, Menu, X, ArrowRight, FileText, Globe, MessageSquare } from 'lucide-react';

const CompanyWebsite = () => {
  const [mobileMenuOpen, setMobileMenuOpen] = useState(false);
  const [scrolled, setScrolled] = useState(false);

  useEffect(() => {
    const handleScroll = () => {
      setScrolled(window.scrollY > 50);
    };
    window.addEventListener('scroll', handleScroll);
    return () => window.removeEventListener('scroll', handleScroll);
  }, []);

  const scrollToSection = (id) => {
    const element = document.getElementById(id);
    if (element) {
      element.scrollIntoView({ behavior: 'smooth' });
      setMobileMenuOpen(false);
    }
  };

  return (
    <div className="w-full bg-white">
      {/* Navigation */}
      <nav className={`fixed w-full z-50 transition-all duration-300 ${scrolled ? 'bg-white shadow-lg' : 'bg-transparent'}`}>
        <div className="max-w-7xl mx-auto px-6 py-4">
          <div className="flex items-center justify-between">
            <div className="flex items-center gap-3">
              <Shield className={`w-8 h-8 ${scrolled ? 'text-blue-600' : 'text-white'}`} />
              <span className={`text-2xl font-bold ${scrolled ? 'text-gray-900' : 'text-white'}`}>Operation Integrity</span>
            </div>
            
            {/* Desktop Menu */}
            <div className="hidden md:flex items-center gap-8">
              <button onClick={() => scrollToSection('problem')} className={`${scrolled ? 'text-gray-700 hover:text-blue-600' : 'text-white hover:text-blue-200'} transition`}>Problem</button>
              <button onClick={() => scrollToSection('solution')} className={`${scrolled ? 'text-gray-700 hover:text-blue-600' : 'text-white hover:text-blue-200'} transition`}>Solution</button>
              <button onClick={() => scrollToSection('how-it-works')} className={`${scrolled ? 'text-gray-700 hover:text-blue-600' : 'text-white hover:text-blue-200'} transition`}>How It Works</button>
              <button onClick={() => scrollToSection('impact')} className={`${scrolled ? 'text-gray-700 hover:text-blue-600' : 'text-white hover:text-blue-200'} transition`}>Impact</button>
              <button onClick={() => scrollToSection('contact')} className="bg-blue-600 text-white px-6 py-2 rounded-full hover:bg-blue-700 transition">Get Started</button>
            </div>

            {/* Mobile Menu Button */}
            <button onClick={() => setMobileMenuOpen(!mobileMenuOpen)} className="md:hidden">
              {mobileMenuOpen ? <X className="w-6 h-6" /> : <Menu className="w-6 h-6" />}
            </button>
          </div>

          {/* Mobile Menu */}
          {mobileMenuOpen && (
            <div className="md:hidden mt-4 pb-4 space-y-3">
              <button onClick={() => scrollToSection('problem')} className="block w-full text-left text-gray-700 hover:text-blue-600 py-2">Problem</button>
              <button onClick={() => scrollToSection('solution')} className="block w-full text-left text-gray-700 hover:text-blue-600 py-2">Solution</button>
              <button onClick={() => scrollToSection('how-it-works')} className="block w-full text-left text-gray-700 hover:text-blue-600 py-2">How It Works</button>
              <button onClick={() => scrollToSection('impact')} className="block w-full text-left text-gray-700 hover:text-blue-600 py-2">Impact</button>
              <button onClick={() => scrollToSection('contact')} className="block w-full text-left bg-blue-600 text-white px-6 py-2 rounded-full hover:bg-blue-700 transition">Get Started</button>
            </div>
          )}
        </div>
      </nav>

      {/* Hero Section */}
      <section className="relative bg-gradient-to-br from-blue-900 via-blue-800 to-indigo-900 text-white pt-32 pb-20 px-6 overflow-hidden">
        <div className="absolute inset-0 opacity-10">
          <div className="absolute top-20 left-10 w-72 h-72 bg-blue-400 rounded-full blur-3xl"></div>
          <div className="absolute bottom-20 right-10 w-96 h-96 bg-indigo-400 rounded-full blur-3xl"></div>
        </div>
        
        <div className="max-w-6xl mx-auto relative z-10">
          <div className="text-center mb-12">
            <Shield className="w-20 h-20 mx-auto mb-6 text-blue-300" />
            <h1 className="text-5xl md:text-6xl font-bold mb-6 leading-tight">
              AI-Powered Compliance<br/>Across Global Markets
            </h1>
            <p className="text-xl md:text-2xl text-blue-100 mb-8 max-w-3xl mx-auto">
              Automating transaction compliance across jurisdictions with multi-agent AI intelligence
            </p>
            <button onClick={() => scrollToSection('contact')} className="bg-white text-blue-900 px-8 py-4 rounded-full text-lg font-semibold hover:bg-blue-50 transition shadow-xl inline-flex items-center gap-2">
              Request a Demo <ArrowRight className="w-5 h-5" />
            </button>
          </div>

          {/* Stats */}
          <div className="grid grid-cols-1 md:grid-cols-3 gap-8 mt-16">
            <div className="text-center">
              <div className="text-4xl font-bold text-blue-300 mb-2">70-90%</div>
              <div className="text-blue-100">Time Reduction</div>
            </div>
            <div className="text-center">
              <div className="text-4xl font-bold text-blue-300 mb-2">$2-5M</div>
              <div className="text-blue-100">Annual Cost Savings</div>
            </div>
            <div className="text-center">
              <div className="text-4xl font-bold text-blue-300 mb-2">85%+</div>
              <div className="text-blue-100">Risk Mitigation</div>
            </div>
          </div>
        </div>
      </section>

      {/* Problem Section */}
      <section id="problem" className="py-20 px-6 bg-gray-50">
        <div className="max-w-6xl mx-auto">
          <div className="flex items-center justify-center mb-12">
            <AlertTriangle className="w-12 h-12 text-red-600 mr-4" />
            <h2 className="text-4xl md:text-5xl font-bold text-gray-900">The Problem</h2>
          </div>
          
          <div className="grid grid-cols-1 md:grid-cols-2 gap-8">
            <div className="bg-white p-8 rounded-xl shadow-lg border-l-4 border-red-600">
              <h3 className="text-xl font-bold text-gray-900 mb-4">Complex Regulatory Landscape</h3>
              <p className="text-gray-700">Transactions crossing multiple jurisdictions face dozens of regulatory requirements that are constantly changing.</p>
            </div>
            <div className="bg-white p-8 rounded-xl shadow-lg border-l-4 border-red-600">
              <h3 className="text-xl font-bold text-gray-900 mb-4">Manual Processes Are Failing</h3>
              <p className="text-gray-700">Manual compliance checks are slow, expensive, and error-prone - human teams simply can't keep pace.</p>
            </div>
            <div className="bg-white p-8 rounded-xl shadow-lg border-l-4 border-red-600">
              <h3 className="text-xl font-bold text-gray-900 mb-4">High Stakes</h3>
              <p className="text-gray-700">Penalties average $14.8M per compliance failure, creating massive financial and reputational risk.</p>
            </div>
            <div className="bg-white p-8 rounded-xl shadow-lg border-l-4 border-red-600">
              <h3 className="text-xl font-bold text-gray-900 mb-4">Competitive Disadvantage</h3>
              <p className="text-gray-700">Slow approval processes measured in weeks or months cause you to lose deals to faster competitors.</p>
            </div>
          </div>
        </div>
      </section>

      {/* Workflow Section */}
      <section className="py-20 px-6 bg-white">
        <div className="max-w-7xl mx-auto">
          <h2 className="text-4xl md:text-5xl font-bold text-gray-900 text-center mb-4">Our Project Workflow</h2>
          <p className="text-xl text-gray-600 text-center mb-16">From transaction input to legally sound output in hours, not weeks</p>
          
          <div className="overflow-x-auto">
            <div className="flex items-center justify-between gap-4 min-w-max px-4">
              {/* Input */}
              <div className="flex-1 min-w-[200px]">
                <div className="bg-gradient-to-br from-blue-50 to-blue-100 p-6 rounded-xl border-2 border-blue-400 shadow-lg">
                  <div className="flex items-center gap-2 mb-3">
                    <FileText className="w-6 h-6 text-blue-600" />
                    <div className="font-bold text-lg text-gray-900">Input</div>
                  </div>
                  <div className="font-semibold text-gray-800 mb-3">Transaction/Trade</div>
                  <div className="space-y-2 text-sm text-gray-700">
                    <div>• File Upload</div>
                    <div>• OMS API</div>
                    <div>• Text Description</div>
                  </div>
                </div>
              </div>

              <ArrowRight className="text-gray-400 flex-shrink-0" />

              {/* Analysis stages */}
              {[
                { title: 'Jurisdiction', desc: 'Identify applicable regions & laws' },
                { title: 'Products', desc: 'Classify products being transacted' },
                { title: 'Counterparties', desc: 'Analyze parties involved' },
                { title: 'Regulatory Bodies', desc: 'Determine governing authorities' }
              ].map((stage, idx) => (
                <React.Fragment key={idx}>
                  <div className="flex-1 min-w-[180px]">
                    <div className="bg-gradient-to-br from-purple-50 to-purple-100 p-6 rounded-xl border-2 border-purple-400 shadow-lg">
                      <div className="flex items-center gap-2 mb-3">
                        <Network className="w-6 h-6 text-purple-600" />
                        <div className="font-bold text-lg text-gray-900">Analysis {idx + 1}</div>
                      </div>
                      <div className="font-semibold text-gray-800 mb-2">{stage.title}</div>
                      <div className="text-sm text-gray-600 italic">{stage.desc}</div>
                    </div>
                  </div>
                  <ArrowRight className="text-gray-400 flex-shrink-0" />
                </React.Fragment>
              ))}

              {/* Output */}
              <div className="flex-1 min-w-[220px]">
                <div className="bg-gradient-to-br from-green-50 to-green-100 p-6 rounded-xl border-2 border-green-400 shadow-lg">
                  <div className="flex items-center gap-2 mb-3">
                    <CheckCircle className="w-6 h-6 text-green-600" />
                    <div className="font-bold text-lg text-gray-900">Output</div>
                  </div>
                  <div className="font-semibold text-gray-800 mb-3">Legal Assessment</div>
                  <div className="space-y-1 text-sm text-gray-800 font-medium">
                    <div>✓ Legally Sound: YES/NO</div>
                    <div>→ Suggested Changes</div>
                    <div>→ Cost/Time Optimization</div>
                    <div>→ Required Contracts</div>
                    <div>→ Decision Logic</div>
                  </div>
                </div>
              </div>
            </div>
          </div>
        </div>
      </section>

      {/* Solution Section */}
      <section id="solution" className="py-20 px-6 bg-gradient-to-br from-blue-50 to-indigo-50">
        <div className="max-w-6xl mx-auto">
          <div className="flex items-center justify-center mb-12">
            <Network className="w-12 h-12 text-green-600 mr-4" />
            <h2 className="text-4xl md:text-5xl font-bold text-gray-900">Our Solution</h2>
          </div>

          <div className="bg-white p-10 rounded-2xl shadow-xl mb-12">
            <h3 className="text-2xl font-bold text-gray-900 mb-6">Multi-Agent AI System</h3>
            <div className="space-y-4">
              <div className="flex items-start gap-4">
                <CheckCircle className="w-6 h-6 text-green-600 flex-shrink-0 mt-1" />
                <p className="text-lg text-gray-700">User defines the transaction → Agents autonomously determine the compliance path</p>
              </div>
              <div className="flex items-start gap-4">
                <CheckCircle className="w-6 h-6 text-green-600 flex-shrink-0 mt-1" />
                <p className="text-lg text-gray-700">Specialized agents handle specific compliance domains in parallel</p>
              </div>
              <div className="flex items-start gap-4">
                <CheckCircle className="w-6 h-6 text-green-600 flex-shrink-0 mt-1" />
                <p className="text-lg text-gray-700">Real-time regulation monitoring and adaptive routing</p>
              </div>
              <div className="flex items-start gap-4">
                <CheckCircle className="w-6 h-6 text-green-600 flex-shrink-0 mt-1" />
                <p className="text-lg text-gray-700">Agents collaborate to navigate complex multi-jurisdictional requirements</p>
              </div>
              <div className="flex items-start gap-4">
                <CheckCircle className="w-6 h-6 text-green-600 flex-shrink-0 mt-1" />
                <p className="text-lg text-gray-700">Human-in-the-loop for final review and approval with full transparency</p>
              </div>
            </div>
          </div>
        </div>
      </section>

      {/* How It Works */}
      <section id="how-it-works" className="py-20 px-6 bg-white">
        <div className="max-w-6xl mx-auto">
          <h2 className="text-4xl md:text-5xl font-bold text-gray-900 text-center mb-4">How It Works</h2>
          <p className="text-xl text-gray-600 text-center mb-16">Six specialized AI agents working together</p>

          <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-6">
            {[
              { name: 'Orchestrator', role: 'Routes transaction & coordinates agents', color: 'blue' },
              { name: 'Jurisdiction', role: 'Identifies applicable regions & laws', color: 'indigo' },
              { name: 'Regulatory', role: 'Checks specific regulations (AML, KYC, etc.)', color: 'purple' },
              { name: 'Document', role: 'Generates required compliance docs', color: 'pink' },
              { name: 'Risk Assessor', role: 'Scores risk and flags concerns', color: 'red' },
              { name: 'Audit Trail', role: 'Records all decisions & reasoning', color: 'orange' }
            ].map((agent, idx) => (
              <div key={idx} className={`bg-gradient-to-br from-${agent.color}-50 to-${agent.color}-100 p-6 rounded-xl border-2 border-${agent.color}-300 shadow-lg hover:shadow-xl transition`}>
                <div className="flex items-center mb-3">
                  <div className={`w-10 h-10 rounded-full bg-${agent.color}-600 flex items-center justify-center mr-3`}>
                    <span className="text-white font-bold">{idx + 1}</span>
                  </div>
                  <h3 className="text-xl font-bold text-gray-900">{agent.name} Agent</h3>
                </div>
                <p className="text-gray-700">{agent.role}</p>
              </div>
            ))}
          </div>
        </div>
      </section>

      {/* Real Example */}
      <section className="py-20 px-6 bg-gray-50">
        <div className="max-w-5xl mx-auto">
          <h2 className="text-4xl md:text-5xl font-bold text-gray-900 text-center mb-4">Real-World Example</h2>
          <p className="text-xl text-gray-600 text-center mb-12">Cross-Border Equity Trade Analysis</p>

          <div className="bg-white rounded-2xl shadow-xl p-8">
            <div className="space-y-6">
              {[
                { step: 1, text: "Input: User uploads CSV - 10,000 shares of ASML (Dutch semiconductor) from US hedge fund to Japanese subsidiary" },
                { step: 2, text: "Jurisdiction Analysis: Identifies US (SEC), Netherlands (AFM), Japan (FSA), cross-listing regulations" },
                { step: 3, text: "Product Analysis: Classified as foreign equity security, technology sector restrictions flagged" },
                { step: 4, text: "Counterparty Analysis: US entity (accredited), Japanese subsidiary (wholly-owned), beneficial ownership verified" },
                { step: 5, text: "Regulatory Analysis: Checks export controls (semiconductors), FDI rules, settlement requirements (T+2)" },
                { step: 6, text: "Output - Legally Sound: NO - Missing CFIUS notification for tech transfer to Asian subsidiary", highlight: true },
                { step: 7, text: "Suggested Changes: File CFIUS declaration, add technology transfer covenant to trade agreement", highlight: true },
                { step: 8, text: "Optimization: Route through US custodian to reduce FX costs by 0.3%, save 2 days settlement time", highlight: true },
                { step: 9, text: "Required Contracts: Cross-border equity purchase agreement, CFIUS filing, custodial agreement amendment", highlight: true },
                { step: 10, text: "Decision Logic: CFIUS triggered by: (1) semiconductor classification, (2) foreign subsidiary buyer, (3) >$50M valuation threshold", highlight: true }
              ].map((item) => (
                <div key={item.step} className="flex items-start gap-4">
                  <div className={`w-8 h-8 rounded-full ${item.highlight ? 'bg-green-600' : 'bg-blue-600'} flex items-center justify-center flex-shrink-0`}>
                    <span className="text-white font-bold text-sm">{item.step}</span>
                  </div>
                  <p className={`text-gray-800 ${item.highlight ? 'font-semibold' : ''}`}>{item.text}</p>
                </div>
              ))}
            </div>
          </div>
        </div>
      </section>

      {/* Impact Section */}
      <section id="impact" className="py-20 px-6 bg-gradient-to-br from-green-50 to-emerald-50">
        <div className="max-w-6xl mx-auto">
          <div className="flex items-center justify-center mb-12">
            <TrendingUp className="w-12 h-12 text-green-600 mr-4" />
            <h2 className="text-4xl md:text-5xl font-bold text-gray-900">Business Impact</h2>
          </div>

          <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-4 gap-8">
            {[
              { value: '70-90%', label: 'Time Reduction', detail: 'Hours instead of weeks' },
              { value: '$2-5M/year', label: 'Cost Savings', detail: 'Reduced legal/compliance overhead' },
              { value: '85%+', label: 'Risk Mitigation', detail: 'Fewer missed requirements' },
              { value: 'First Mover', label: 'Competitive Edge', detail: 'Speed enables more deals' }
            ].map((metric, idx) => (
              <div key={idx} className="bg-white p-8 rounded-xl shadow-lg text-center hover:shadow-2xl transition">
                <div className="text-4xl font-bold text-green-600 mb-3">{metric.value}</div>
                <div className="text-xl font-semibold text-gray-900 mb-2">{metric.label}</div>
                <div className="text-gray-600">{metric.detail}</div>
              </div>
            ))}
          </div>
        </div>
      </section>

      {/* Technology Stack */}
      <section className="py-20 px-6 bg-white">
        <div className="max-w-5xl mx-auto">
          <h2 className="text-4xl md:text-5xl font-bold text-gray-900 text-center mb-4">Technology Stack</h2>
          <p className="text-xl text-gray-600 text-center mb-12">Built on cutting-edge AI infrastructure</p>

          <div className="grid grid-cols-1 md:grid-cols-2 gap-6">
            {[
              { category: 'Agent Framework', tech: 'LangChain / AutoGen' },
              { category: 'LLM', tech: 'Claude 4 Sonnet + GPT-4' },
              { category: 'Knowledge Base', tech: 'Pinecone / Weaviate' },
              { category: 'Data Sources', tech: 'RegTech APIs, OFAC, Financial Crime DB' },
              { category: 'Orchestration', tech: 'Temporal / Apache Airflow' },
              { category: 'UI/UX', tech: 'React + Visualization Dashboard' }
            ].map((item, idx) => (
              <div key={idx} className="bg-gradient-to-r from-gray-50 to-blue-50 p-6 rounded-xl border border-gray-200 shadow-md hover:shadow-lg transition flex items-center justify-between">
                <span className="text-lg font-semibold text-gray-700">{item.category}</span>
                <span className="text-lg text-blue-600 font-mono">{item.tech}</span>
              </div>
            ))}
          </div>
        </div>
      </section>

      {/* CTA Section */}
      <section id="contact" className="py-20 px-6 bg-gradient-to-br from-blue-900 via-blue-800 to-indigo-900 text-white">
        <div className="max-w-4xl mx-auto text-center">
          <h2 className="text-4xl md:text-5xl font-bold mb-6">Ready to Transform Your Compliance?</h2>
          <p className="text-xl text-blue-100 mb-8">Join leading financial institutions automating cross-jurisdictional compliance</p>
          
          <div className="flex flex-col sm:flex-row gap-4 justify-center items-center">
            <button className="bg-white text-blue-900 px-8 py-4 rounded-full text-lg font-semibold hover:bg-blue-50 transition shadow-xl inline-flex items-center gap-2">
              <MessageSquare className="w-5 h-5" />
              Request a Demo
            </button>
            <button className="bg-transparent border-2 border-white text-white px-8 py-4 rounded-full text-lg font-semibold hover:bg-white hover:text-blue-900 transition">
              View Documentation
            </button>
          </div>
        </div>
      </section>

      {/* Footer */}
      <footer className="bg-gray-900 text-gray-300 py-12 px-6">
        <div className="max-w-6xl mx-auto">
          <div className="grid grid-cols-1 md:grid-cols-3 gap-8 mb-8">
            <div>
              <div className="flex items-center gap-2 mb-4">
                <Shield className="w-6 h-6 text-blue-400" />
                <span className="text-xl font-bold text-white">Operation Integrity</span>
              </div>
              <p className="text-gray-400">AI-powered compliance for the modern financial world.</p>
            </div>
            <div>
              <h3 className="font-bold text-white mb-4">Quick Links</h3>
              <div className="space-y-2">
                <button onClick={() => scrollToSection('problem')} className="block hover:text-blue-400 transition">Problem</button>
                <button onClick={() => scrollToSection('solution')} className="block hover:text-blue-400 transition">Solution</button>
                <button onClick={() => scrollToSection('how-it-works')} className="block hover:text-blue-400 transition">How It Works</button>
                <button onClick={() => scrollToSection('impact')} className="block hover:text-blue-400 transition">Impact</button>
              </div>
            </div>
            <div>
              <h3 className="font-bold text-white mb-4">Contact</h3>
              <div className="space-y-2 text-gray-400">
                <p>info@operationintegrity.ai</p>
                <p>+1 (555) 123-4567</p>
              </div>
            </div>
          </div>
          <div className="border-t border-gray-800 pt-8 text-center text-gray-500">
            <p>&copy; 2025 Operation Integrity. All rights reserved.</p>
          </div>
        </div>
      </footer>
    </div>
  );
};

export default CompanyWebsite;