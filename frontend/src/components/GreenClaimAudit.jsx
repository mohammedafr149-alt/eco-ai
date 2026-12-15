import React, { useState } from 'react';
import { ShieldCheck, ShieldAlert, Shield, ArrowLeft, RefreshCw, Copy, CheckCircle2, ChevronRight, AlertTriangle, ExternalLink, ShieldQuestion, ShieldX } from 'lucide-react';
import { verifyGreenClaim } from '../services/api';
import useStore from '../store/useStore';

export default function GreenClaimAudit({ onNavigate }) {
  const [step, setStep] = useState(1); // 1: Input, 2: Loading, 3: Results
  const [productName, setProductName] = useState('');
  const [claimText, setClaimText] = useState('');
  const [error, setError] = useState(null);
  const [result, setResult] = useState(null);
  
  const [analysisStage, setAnalysisStage] = useState(0);

  const handleSubmit = async (e) => {
    e.preventDefault();
    if (!claimText || claimText.length < 5) {
      setError("Please provide a specific environmental claim to analyze.");
      return;
    }
    setError(null);
    setStep(2);
    setAnalysisStage(0);

    const stageInterval = setInterval(() => {
      setAnalysisStage(prev => (prev < 3 ? prev + 1 : prev));
    }, 800);

    const startTime = Date.now();
    try {
      const data = await verifyGreenClaim(productName || "Unknown Product", claimText);
      
      const elapsed = Date.now() - startTime;
      const remaining = Math.max(0, 3200 - elapsed);
      
      setTimeout(() => {
        clearInterval(stageInterval);
        setResult(data);
        setStep(3);
      }, remaining);
    } catch (err) {
      clearInterval(stageInterval);
      setError("Failed to reach verification servers. Please check your connection.");
      setStep(1);
    }
  };

  const getAssessmentStyles = (outcome) => {
    switch (outcome) {
      case "Supported by Available Evidence":
        return { bg: "bg-emerald-50", border: "border-emerald-200", text: "text-emerald-800", icon: <ShieldCheck className="w-8 h-8 text-emerald-600"/>, color: "text-emerald-600" };
      case "Partially Supported":
        return { bg: "bg-teal-50", border: "border-teal-200", text: "text-teal-800", icon: <Shield className="w-8 h-8 text-teal-600"/>, color: "text-teal-600" };
      case "Insufficient Evidence":
        return { bg: "bg-slate-50", border: "border-slate-200", text: "text-slate-800", icon: <ShieldQuestion className="w-8 h-8 text-slate-600"/>, color: "text-slate-600" };
      case "Potentially Misleading":
        return { bg: "bg-amber-50", border: "border-amber-200", text: "text-amber-800", icon: <AlertTriangle className="w-8 h-8 text-amber-600"/>, color: "text-amber-600" };
      case "Contradicted by Evidence":
        return { bg: "bg-rose-50", border: "border-rose-200", text: "text-rose-800", icon: <ShieldX className="w-8 h-8 text-rose-600"/>, color: "text-rose-600" };
      default:
        return { bg: "bg-slate-50", border: "border-slate-200", text: "text-slate-800", icon: <Shield className="w-8 h-8 text-slate-600"/>, color: "text-slate-600" };
    }
  };

  const renderHeader = () => (
    <div className="mb-8 text-center animate-in fade-in zoom-in duration-500">
      <div className="flex items-center justify-center gap-2 text-sm font-bold text-slate-500 mb-6 cursor-pointer">
        <span className="hover:text-rose-600 transition-colors" onClick={() => onNavigate('home')}>Home</span>
        <ChevronRight className="w-4 h-4"/>
        <span className="text-slate-800">GreenClaim Checker</span>
      </div>
      <div className="w-20 h-20 bg-rose-50 rounded-full flex items-center justify-center mx-auto mb-6 shadow-sm border border-rose-100">
        <ShieldCheck className="w-10 h-10 text-rose-600" />
      </div>
      <h1 className="text-3xl md:text-5xl font-black text-slate-900 mb-4 tracking-tight">GreenClaim Checker</h1>
      <p className="text-slate-600 font-medium max-w-2xl mx-auto mb-6">
        Discover whether environmental claims are supported by evidence, unclear, or potentially misleading.
      </p>
    </div>
  );

  return (
    <div className="min-h-screen bg-slate-50 text-slate-800 font-sans p-6 md:p-10">
      <div className="max-w-4xl mx-auto">
        {step !== 3 && renderHeader()}

        {step === 1 && (
          <div className="bg-white rounded-3xl p-8 shadow-xl border border-slate-100 animate-in slide-in-from-bottom-8 duration-500">
            <h2 className="text-2xl font-black text-slate-900 mb-2">Verify a Claim</h2>
            <p className="text-sm text-slate-500 font-medium mb-6">Enter a product label, advertisement, brand statement, or sustainability claim. EcoChoice AI will assess the wording, identify supporting evidence where available, and highlight what still needs verification.</p>
            
            {error && (
              <div className="bg-red-50 text-red-600 p-4 rounded-xl mb-6 flex items-center gap-3 font-bold text-sm border border-red-100">
                <AlertTriangle className="w-5 h-5"/> {error}
              </div>
            )}

            <form onSubmit={handleSubmit} className="space-y-6">
              <div>
                <label className="block text-xs font-bold text-slate-700 mb-2">Environmental Claim *</label>
                <textarea 
                  required
                  rows={4}
                  value={claimText}
                  onChange={e => setClaimText(e.target.value)}
                  placeholder="Example: Our packaging is 100% biodegradable and carbon neutral."
                  className="w-full bg-slate-50 border border-slate-200 rounded-xl px-4 py-3 text-sm focus:outline-none focus:ring-2 focus:ring-rose-500 transition-shadow resize-none"
                />
              </div>
              <div>
                <label className="block text-xs font-bold text-slate-700 mb-2">Product or Brand Name <span className="text-slate-400 font-normal">(Optional)</span></label>
                <input 
                  type="text" 
                  value={productName}
                  onChange={e => setProductName(e.target.value)}
                  placeholder="e.g. EcoBreeze Air Purifier"
                  className="w-full bg-slate-50 border border-slate-200 rounded-xl px-4 py-3 text-sm focus:outline-none focus:ring-2 focus:ring-rose-500 transition-shadow"
                />
              </div>
              <p className="text-xs text-slate-500 font-medium bg-slate-50 p-3 rounded-lg border border-slate-100">
                Provide the exact wording and a source link when available for a more reliable assessment.
              </p>
              <div className="flex gap-4 pt-2">
                <button type="button" onClick={() => {setClaimText(''); setProductName('');}} className="px-6 py-3.5 bg-slate-100 hover:bg-slate-200 text-slate-700 rounded-xl font-bold transition-colors">Clear</button>
                <button type="submit" disabled={!claimText} className="flex-1 bg-[#be123c] hover:bg-[#9f1239] disabled:bg-rose-300 text-white rounded-xl font-bold shadow-lg transition-colors flex items-center justify-center gap-2">
                  <ShieldCheck className="w-5 h-5"/> Check Claim
                </button>
              </div>
            </form>
          </div>
        )}

        {step === 2 && (
          <div className="flex flex-col items-center justify-center text-center py-20 animate-in fade-in duration-500">
            <div className="relative w-32 h-32 mb-8">
              <div className="absolute inset-0 border-4 border-rose-100 rounded-full"></div>
              <div className="absolute inset-0 border-4 border-rose-600 rounded-full border-t-transparent animate-spin"></div>
              <div className="absolute inset-0 flex items-center justify-center text-rose-600">
                <ShieldCheck className="w-10 h-10 animate-pulse" />
              </div>
            </div>
            <h2 className="text-2xl font-black text-slate-900 mb-2">Analyzing Environmental Claim</h2>
            <p className="text-slate-500 font-medium max-w-sm mb-8">Examining the wording, checking available evidence, and identifying information that needs verification.</p>
            
            <div className="bg-white p-4 rounded-xl shadow-sm border border-slate-100 min-w-[300px]">
              {[
                "Identifying the environmental claim...",
                "Assessing the specificity of the wording...",
                "Checking available evidence and sources...",
                "Preparing the assessment..."
              ].map((st, i) => (
                <div key={i} className={`flex items-center gap-3 p-2 transition-opacity duration-300 ${i <= analysisStage ? 'opacity-100' : 'opacity-20'} ${i === analysisStage ? 'text-rose-600 font-bold' : 'text-slate-600 font-medium text-sm'}`}>
                  {i < analysisStage ? <CheckCircle2 className="w-4 h-4 text-rose-500"/> : i === analysisStage ? <RefreshCw className="w-4 h-4 animate-spin"/> : <div className="w-4 h-4 rounded-full border-2 border-slate-200"></div>}
                  {st}
                </div>
              ))}
            </div>
          </div>
        )}

        {step === 3 && result && (() => {
          const styles = getAssessmentStyles(result.assessment_outcome);
          return (
            <div className="animate-in slide-in-from-bottom-8 duration-500">
              <div className="flex items-center justify-between mb-8">
                <h1 className="text-3xl font-black text-slate-900 flex items-center gap-3">
                  <ShieldCheck className="w-8 h-8 text-rose-600"/> Claim Assessment
                </h1>
                <button onClick={() => {setStep(1); setResult(null);}} className="text-sm font-bold text-slate-500 hover:text-slate-800 flex items-center gap-1 bg-white px-4 py-2 rounded-lg border border-slate-200 shadow-sm"><RefreshCw className="w-4 h-4"/> Check Another Claim</button>
              </div>

              {/* Top Summary Card */}
              <div className={`rounded-3xl p-8 border ${styles.bg} ${styles.border} mb-8 flex flex-col md:flex-row items-center gap-6 shadow-sm`}>
                <div className="shrink-0 bg-white p-4 rounded-full shadow-sm">
                  {styles.icon}
                </div>
                <div>
                  <div className={`text-xs font-black tracking-wider uppercase mb-1 ${styles.color}`}>Assessment Outcome</div>
                  <h2 className={`text-3xl font-black mb-3 ${styles.text}`}>{result.assessment_outcome}</h2>
                  <div className="bg-white/60 p-4 rounded-xl border border-white/50">
                    <p className="text-sm font-bold text-slate-700 italic">"{result.claim_text}"</p>
                  </div>
                </div>
              </div>

              <div className="grid grid-cols-1 md:grid-cols-3 gap-8 mb-8">
                <div className="md:col-span-2 space-y-8">
                  {/* Why We Reached This Assessment */}
                  <div className="bg-white rounded-3xl p-8 shadow-sm border border-slate-200">
                    <h3 className="text-xl font-black text-slate-900 mb-4">Why We Reached This Assessment</h3>
                    <p className="text-sm text-slate-600 font-medium leading-relaxed mb-6">{result.why_result}</p>
                    
                    {result.warning_signs && result.warning_signs.length > 0 && (
                      <div className="mt-6">
                        <h4 className="text-xs font-black tracking-wider uppercase text-amber-600 mb-3 flex items-center gap-2"><AlertTriangle className="w-4 h-4"/> Greenwashing Warning Signs</h4>
                        <div className="space-y-3">
                          {result.warning_signs.map((ws, i) => (
                            <div key={i} className="bg-amber-50 border border-amber-100 p-4 rounded-xl flex items-start gap-3">
                              <ShieldAlert className="w-5 h-5 text-amber-500 shrink-0 mt-0.5"/>
                              <div>
                                <strong className="text-amber-900 text-sm block mb-0.5">{ws.sign}</strong>
                                <span className="text-amber-700 text-xs font-medium">{ws.explanation}</span>
                              </div>
                            </div>
                          ))}
                        </div>
                      </div>
                    )}
                  </div>

                  {/* Evidence & Sources */}
                  <div className="bg-white rounded-3xl p-8 shadow-sm border border-slate-200">
                    <h3 className="text-xl font-black text-slate-900 mb-4">Evidence & Sources</h3>
                    {(!result.evidence_sources || result.evidence_sources.length === 0) ? (
                      <p className="text-sm text-slate-500 font-medium bg-slate-50 p-4 rounded-xl border border-slate-100">
                        No authoritative sources or product-specific environmental declarations could be retrieved to verify this claim.
                      </p>
                    ) : (
                      <div className="space-y-4">
                        {result.evidence_sources.map((src, i) => (
                          <div key={i} className="bg-slate-50 border border-slate-200 p-4 rounded-xl">
                            <div className="flex justify-between items-start mb-2">
                              <h4 className="font-bold text-slate-900 text-sm">{src.title}</h4>
                              <a href={src.url} target="_blank" rel="noreferrer" className="text-rose-600 hover:text-rose-700 p-1"><ExternalLink className="w-4 h-4"/></a>
                            </div>
                            <div className="text-[10px] font-bold text-slate-500 uppercase tracking-wider mb-2">{src.org} • {src.date || 'Unknown Date'}</div>
                            <p className="text-xs text-slate-600 font-medium">{src.summary}</p>
                          </div>
                        ))}
                      </div>
                    )}
                  </div>
                </div>

                <div className="space-y-6">
                  {/* Confidence and limitations */}
                  <div className="bg-white rounded-3xl p-6 shadow-sm border border-slate-200">
                    <h3 className="font-black text-slate-900 mb-3">Analysis Limitations</h3>
                    <div className="mb-4">
                      <div className="flex justify-between text-xs font-bold text-slate-700 mb-1">
                        <span>Confidence Score</span>
                        <span>{result.confidence_score}%</span>
                      </div>
                      <div className="w-full h-2 bg-slate-100 rounded-full overflow-hidden">
                        <div className="h-full bg-slate-400" style={{width: `${result.confidence_score}%`}}></div>
                      </div>
                    </div>
                    <ul className="text-xs text-slate-600 font-medium space-y-2 list-disc pl-4">
                      {result.limitations?.map((lim, i) => <li key={i}>{lim}</li>) || <li>Assessment is based on text analysis only.</li>}
                    </ul>
                  </div>

                  {/* How to verify */}
                  <div className="bg-white rounded-3xl p-6 shadow-sm border border-slate-200">
                    <h3 className="font-black text-slate-900 mb-3">How to Verify</h3>
                    <ul className="text-xs text-slate-600 font-medium space-y-3">
                      {result.verification_steps?.map((step, i) => (
                        <li key={i} className="flex gap-2 items-start"><CheckCircle2 className="w-4 h-4 text-emerald-500 shrink-0"/> <span>{step}</span></li>
                      ))}
                    </ul>
                  </div>

                  {/* Safer Alternative Wording */}
                  {result.alternative_wording && (
                    <div className="bg-emerald-50 rounded-3xl p-6 shadow-sm border border-emerald-100">
                      <h3 className="font-black text-emerald-900 mb-2">Safer Alternative Wording</h3>
                      <p className="text-xs text-emerald-800 font-medium leading-relaxed italic">"{result.alternative_wording}"</p>
                    </div>
                  )}
                </div>
              </div>

              <div className="flex gap-4">
                <button onClick={() => {setStep(1);}} className="flex-1 bg-white border border-slate-200 hover:bg-slate-50 text-slate-700 py-4 rounded-xl font-bold shadow-sm transition-colors flex items-center justify-center gap-2">
                  Edit Claim
                </button>
                <button onClick={() => navigator.clipboard.writeText(`GreenClaim Assessment:\nClaim: ${result.claim_text}\nOutcome: ${result.assessment_outcome}\nWhy: ${result.why_result}`)} className="flex-1 bg-[#be123c] hover:bg-[#9f1239] text-white py-4 rounded-xl font-bold shadow-lg transition-colors flex items-center justify-center gap-2">
                  <Copy className="w-4 h-4"/> Copy Assessment
                </button>
              </div>
            </div>
          );
        })()}
      </div>
    </div>
  );
}
