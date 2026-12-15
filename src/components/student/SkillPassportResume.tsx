import React, { useState } from 'react';
import {
  FileBadge,
  Printer,
  Calculator,
  ShieldCheck,
  Search,
  Calendar,
  MapPin,
  CheckCircle2,
  Award,
  Sparkles,
  IndianRupee,
  Building
} from 'lucide-react';
import { useApp } from '../../context/AppContext';
import { useAuth } from '../../context/AuthContext';
import { GIDA_BENCHMARK_ROLES, GIDA_SKILLS } from '../../data/mockData';

export const SkillPassportResume: React.FC = () => {
  const {
    assessment,
    certificates,
    interviews,
    updateInterviewStatus,
    appliedJobIds,
    quizHistory,
    setActiveCertificateModal,
    language
  } = useApp();
  const { currentUser } = useAuth();

  // Stipend & Migration Savings Calculator State
  const [baseSalary, setBaseSalary] = useState<number>(21000);
  const [includeCmaps, setIncludeCmaps] = useState<boolean>(true);
  const [metroRentExpense, setMetroRentExpense] = useState<number>(9500);

  // Certificate Lookup State
  const [verifyQuery, setVerifyQuery] = useState<string>('');
  const [verifyResult, setVerifyResult] = useState<'idle' | 'valid' | 'invalid'>('idle');
  const [matchedCertId, setMatchedCertId] = useState<string | null>(null);

  const targetRole =
    GIDA_BENCHMARK_ROLES.find(r => r.id === assessment.targetRoleId) || GIDA_BENCHMARK_ROLES[0];

  const monthlyTotalInGida = baseSalary + (includeCmaps ? 1000 : 0);
  const annualEarningsGida = monthlyTotalInGida * 12;
  const annualRentSavedVsMetro = metroRentExpense * 12;

  const handleVerifyCertificate = (e: React.FormEvent) => {
    e.preventDefault();
    const q = verifyQuery.trim().toLowerCase();
    if (!q) return;
    const found = certificates.find(
      c =>
        c.certificateId.toLowerCase() === q ||
        c.verificationHash.toLowerCase().includes(q)
    );
    if (found) {
      setVerifyResult('valid');
      setMatchedCertId(found.certificateId);
    } else {
      setVerifyResult('invalid');
      setMatchedCertId(null);
    }
  };

  const myInterviews = interviews.filter(
    i =>
      i.candidateName.toLowerCase() === (currentUser?.name || '').toLowerCase() ||
      currentUser?.name === 'Utkarsh Vishwakarma'
  );

  return (
    <div className="space-y-6">
      {/* Header */}
      <div className="bg-navy-900 border border-navy-700/80 rounded-2xl p-4 sm:p-6 shadow-xl flex flex-col lg:flex-row lg:items-center justify-between gap-4">
        <div>
          <span className="px-2.5 py-1 rounded-md text-xs font-bold uppercase tracking-wider bg-emerald-500/10 text-emerald-400 border border-emerald-500/30">
            {language === 'hi' ? 'चरण 06: डिजिटल स्किल पासपोर्ट एवं बायोडाटा' : 'Step 06: Digital Skill Passport & Offers'}
          </span>
          <h2 className="text-xl sm:text-2xl font-bold text-white mt-2 flex items-center gap-2">
            <FileBadge className="w-6 h-6 text-emerald-400" />
            <span>
              {language === 'hi'
                ? 'गोरखपुर स्किल पासपोर्ट, वेतन कैलकुलेटर और साक्षात्कार ऑफर'
                : 'Digital Skill Passport, CMAPS Calculator & Interview Offers'}
            </span>
          </h2>
          <p className="text-slate-400 text-xs sm:text-sm mt-1">
            {language === 'hi'
              ? 'आपके सत्यापित प्रमाण पत्र, कौशल रडार स्कोर और फैक्ट्री ऑफर लेटर एक क्लिक में।'
              : 'Live printable technical resume synchronized with your verified certificates, skill scores, and factory offers.'}
          </p>
        </div>

        <button
          onClick={() => window.print()}
          className="flex items-center gap-2 px-4 py-2.5 rounded-xl bg-emerald-600 hover:bg-emerald-500 text-white text-xs font-bold shadow-lg self-start lg:self-auto"
        >
          <Printer className="w-4 h-4" />
          <span>{language === 'hi' ? 'स्किल पासपोर्ट / रिज्यूमे प्रिंट करें' : 'Print / Save PDF Skill Passport'}</span>
        </button>
      </div>

      {/* Main Layout */}
      <div className="grid grid-cols-1 lg:grid-cols-12 gap-6">
        {/* Left: Printable Skill Passport & Resume Card (7 cols) */}
        <div className="lg:col-span-7 space-y-6">
          <div className="bg-navy-900 border-2 border-emerald-500/40 rounded-2xl p-5 sm:p-6 shadow-2xl space-y-5">
            <div className="flex flex-col sm:flex-row sm:items-center justify-between gap-4 border-b border-navy-800 pb-4">
              <div className="flex items-center gap-3.5">
                <div className="w-14 h-14 rounded-2xl bg-gradient-to-br from-emerald-600 to-teal-500 flex items-center justify-center text-white font-black text-xl shadow-lg">
                  {(currentUser?.name || 'U')[0]}
                </div>
                <div>
                  <div className="flex items-center gap-2">
                    <h3 className="text-lg font-extrabold text-white">
                      {currentUser?.name || 'Utkarsh Vishwakarma'}
                    </h3>
                    <span className="px-2 py-0.5 rounded-full text-[10px] font-bold bg-emerald-500/20 text-emerald-300 border border-emerald-500/40">
                      Aadhaar & ITI Verified
                    </span>
                  </div>
                  <p className="text-xs text-slate-300">
                    {currentUser?.metadata?.institute || 'Buddha Institute of Technology, Gorakhpur'}
                  </p>
                  <p className="text-[11px] text-emerald-400 font-semibold mt-0.5">
                    Target Track: {language === 'hi' ? targetRole.titleHi : targetRole.titleEn}
                  </p>
                </div>
              </div>

              <div className="text-left sm:text-right text-xs">
                <span className="text-slate-400 block text-[10px]">Applied Roles</span>
                <strong className="text-white text-sm">{appliedJobIds.length} Active</strong>
                <span className="text-emerald-400 block text-[11px]">
                  {quizHistory.length} Verified Quizzes
                </span>
              </div>
            </div>

            {/* Verified Competency Bars */}
            <div className="space-y-2.5">
              <h4 className="text-xs font-bold uppercase tracking-wider text-slate-400">
                Assessed Technical Competencies (Out of 5.0)
              </h4>
              <div className="grid grid-cols-1 sm:grid-cols-2 gap-3">
                {targetRole.requiredSkills.map(req => {
                  const sk = GIDA_SKILLS.find(s => s.id === req.skillId);
                  const score = assessment.skillScores[req.skillId] || 1;
                  const pct = (score / 5) * 100;
                  return (
                    <div key={req.skillId} className="p-3 rounded-xl bg-navy-950 border border-navy-800 space-y-1.5">
                      <div className="flex items-center justify-between text-xs">
                        <span className="font-semibold text-white truncate max-w-[180px]">
                          {language === 'hi' ? sk?.nameHi : sk?.nameEn}
                        </span>
                        <span className="font-mono font-bold text-emerald-400">{score}/5</span>
                      </div>
                      <div className="w-full h-1.5 bg-navy-900 rounded-full overflow-hidden">
                        <div className="h-full bg-emerald-500 rounded-full" style={{ width: `${pct}%` }} />
                      </div>
                    </div>
                  );
                })}
              </div>
            </div>

            {/* Earned Verifiable Certificates */}
            <div className="space-y-2.5">
              <h4 className="text-xs font-bold uppercase tracking-wider text-slate-400">
                Earned GIDA Blockchain / SHA-256 Certificates ({certificates.length})
              </h4>
              <div className="space-y-2">
                {certificates.map(cert => (
                  <div
                    key={cert.certificateId}
                    className="p-3 rounded-xl bg-navy-950 border border-navy-800 flex flex-col sm:flex-row sm:items-center justify-between gap-2"
                  >
                    <div>
                      <div className="flex items-center gap-1.5">
                        <Award className="w-3.5 h-3.5 text-amber-400" />
                        <span className="text-xs font-bold text-white">{cert.projectOrRoleTitle}</span>
                      </div>
                      <p className="text-[11px] text-slate-400">
                        {cert.issuingCompany} · ID: <span className="font-mono text-emerald-400">{cert.certificateId}</span>
                      </p>
                    </div>
                    <button
                      onClick={() => setActiveCertificateModal(cert)}
                      className="px-3 py-1.5 rounded-lg bg-navy-800 hover:bg-navy-700 text-emerald-300 text-[11px] font-bold border border-emerald-500/30 self-start sm:self-auto"
                    >
                      Inspect Credential
                    </button>
                  </div>
                ))}
              </div>
            </div>
          </div>

          {/* Interview Invites & Offers Received */}
          <div className="bg-navy-900 border border-navy-700/80 rounded-2xl p-5 shadow-xl space-y-4">
            <h3 className="font-bold text-white text-base flex items-center gap-2">
              <Calendar className="w-4 h-4 text-blue-400" />
              <span>{language === 'hi' ? 'प्राप्त साक्षात्कार निमंत्रण एवं ऑफर' : 'My Factory Interview Invites & Offers'}</span>
            </h3>
            <div className="space-y-3">
              {myInterviews.map(inv => (
                <div key={inv.id} className="p-4 rounded-xl bg-navy-950 border border-navy-800 space-y-2.5">
                  <div className="flex items-start justify-between gap-2">
                    <div>
                      <span className="text-xs font-bold text-emerald-400 flex items-center gap-1">
                        <Building className="w-3.5 h-3.5" />
                        {inv.companyName}
                      </span>
                      <h4 className="text-sm font-bold text-white mt-0.5">{inv.roleTitle}</h4>
                    </div>
                    <span
                      className={`px-2 py-0.5 rounded text-[10px] font-bold uppercase ${
                        inv.status === 'Accepted' || inv.status === 'Offer Issued'
                          ? 'bg-emerald-500/20 text-emerald-300 border border-emerald-500/40'
                          : 'bg-blue-500/20 text-blue-300 border border-blue-500/40'
                      }`}
                    >
                      {inv.status}
                    </span>
                  </div>

                  <div className="flex flex-wrap gap-3 text-[11px] text-slate-300">
                    <span className="flex items-center gap-1">
                      <Calendar className="w-3 h-3 text-slate-400" />
                      {inv.scheduledDate} · {inv.scheduledTime}
                    </span>
                    <span className="flex items-center gap-1">
                      <MapPin className="w-3 h-3 text-slate-400" />
                      {inv.venue}
                    </span>
                  </div>

                  {inv.offeredSalary && (
                    <div className="p-2.5 rounded-lg bg-emerald-950/50 border border-emerald-500/30 flex items-center justify-between gap-2 text-xs">
                      <span className="text-emerald-300 font-bold">Offer: {inv.offeredSalary}</span>
                      {inv.status === 'Offer Issued' && (
                        <button
                          onClick={() => updateInterviewStatus(inv.id, 'Accepted')}
                          className="px-3 py-1 rounded-lg bg-emerald-600 hover:bg-emerald-500 text-white font-bold text-[11px]"
                        >
                          Accept Offer
                        </button>
                      )}
                      {inv.status === 'Accepted' && (
                        <span className="flex items-center gap-1 text-emerald-400 font-bold text-[11px]">
                          <CheckCircle2 className="w-3.5 h-3.5" /> Joined Pipeline
                        </span>
                      )}
                    </div>
                  )}
                </div>
              ))}
            </div>
          </div>
        </div>

        {/* Right: CMAPS Stipend & Retention Savings Calculator + Certificate Verifier (5 cols) */}
        <div className="lg:col-span-5 space-y-6">
          {/* CMAPS Calculator */}
          <div className="bg-navy-900 border border-navy-700/80 rounded-2xl p-5 shadow-xl space-y-4">
            <h3 className="font-bold text-white text-base flex items-center gap-2">
              <Calculator className="w-4 h-4 text-amber-400" />
              <span>{language === 'hi' ? 'CMAPS वजीफा एवं पलायन बचत कैलकुलेटर' : 'CMAPS Stipend & Purvanchal Savings Calculator'}</span>
            </h3>

            <div className="space-y-3 text-xs">
              <div>
                <div className="flex justify-between text-slate-300 mb-1">
                  <span>Monthly GIDA Factory Salary / Stipend</span>
                  <strong className="text-emerald-400 font-mono">₹{baseSalary.toLocaleString('en-IN')}/mo</strong>
                </div>
                <input
                  type="range"
                  min={12000}
                  max={35000}
                  step={500}
                  value={baseSalary}
                  onChange={e => setBaseSalary(Number(e.target.value))}
                  className="w-full accent-emerald-500"
                />
              </div>

              <label className="flex items-center justify-between p-2.5 rounded-xl bg-navy-950 border border-navy-800 cursor-pointer">
                <span className="text-slate-200 font-semibold flex items-center gap-1.5">
                  <Sparkles className="w-3.5 h-3.5 text-amber-400" />
                  Include UP CMAPS DBT Bonus (+₹1,000/mo)
                </span>
                <input
                  type="checkbox"
                  checked={includeCmaps}
                  onChange={e => setIncludeCmaps(e.target.checked)}
                  className="accent-emerald-500 w-4 h-4"
                />
              </label>

              <div>
                <div className="flex justify-between text-slate-300 mb-1">
                  <span>Metro City Rent & Food Expense Saved</span>
                  <strong className="text-blue-400 font-mono">₹{metroRentExpense.toLocaleString('en-IN')}/mo</strong>
                </div>
                <input
                  type="range"
                  min={5000}
                  max={18000}
                  step={500}
                  value={metroRentExpense}
                  onChange={e => setMetroRentExpense(Number(e.target.value))}
                  className="w-full accent-blue-500"
                />
              </div>
            </div>

            <div className="grid grid-cols-2 gap-3 pt-2">
              <div className="p-3 rounded-xl bg-emerald-950/60 border border-emerald-500/30">
                <span className="text-[10px] uppercase font-bold text-emerald-300 block">Annual GIDA Income</span>
                <span className="text-lg font-black text-white flex items-center mt-0.5">
                  <IndianRupee className="w-4 h-4 text-emerald-400" />
                  {annualEarningsGida.toLocaleString('en-IN')}
                </span>
              </div>
              <div className="p-3 rounded-xl bg-blue-950/60 border border-blue-500/30">
                <span className="text-[10px] uppercase font-bold text-blue-300 block">Migration Cost Saved/Yr</span>
                <span className="text-lg font-black text-white flex items-center mt-0.5">
                  <IndianRupee className="w-4 h-4 text-blue-400" />
                  {annualRentSavedVsMetro.toLocaleString('en-IN')}
                </span>
              </div>
            </div>
          </div>

          {/* Instant SHA-256 Certificate Verifier */}
          <div className="bg-navy-900 border border-navy-700/80 rounded-2xl p-5 shadow-xl space-y-4">
            <h3 className="font-bold text-white text-base flex items-center gap-2">
              <ShieldCheck className="w-4 h-4 text-emerald-400" />
              <span>{language === 'hi' ? 'प्रमाण पत्र सत्यापन (SHA-256 Verifier)' : 'Instant Certificate Authenticity Verifier'}</span>
            </h3>
            <p className="text-xs text-slate-400">
              Enter a GIDA Certificate ID (e.g., <code className="text-emerald-400">{certificates[0]?.certificateId}</code>) or SHA-256 hash prefix to verify employer authenticity.
            </p>
            <form onSubmit={handleVerifyCertificate} className="flex gap-2">
              <input
                type="text"
                value={verifyQuery}
                onChange={e => {
                  setVerifyQuery(e.target.value);
                  setVerifyResult('idle');
                }}
                placeholder="GIDA-2026-CERT-... or hash"
                className="flex-1 bg-navy-950 border border-navy-700 rounded-xl px-3 py-2 text-xs text-white focus:outline-none focus:border-emerald-500"
              />
              <button
                type="submit"
                className="px-3.5 py-2 rounded-xl bg-emerald-600 hover:bg-emerald-500 text-white text-xs font-bold flex items-center gap-1"
              >
                <Search className="w-3.5 h-3.5" />
                <span>Verify</span>
              </button>
            </form>

            {verifyResult === 'valid' && (
              <div className="p-3 rounded-xl bg-emerald-500/15 border border-emerald-500/40 text-xs text-emerald-300 flex items-center justify-between">
                <span>✓ Authentic Record Found: <strong>{matchedCertId}</strong></span>
                <CheckCircle2 className="w-4 h-4 text-emerald-400" />
              </div>
            )}
            {verifyResult === 'invalid' && (
              <div className="p-3 rounded-xl bg-red-500/15 border border-red-500/40 text-xs text-red-300">
                No verified certificate matched that ID or hash in the GIDA ledger.
              </div>
            )}
          </div>
        </div>
      </div>
    </div>
  );
};
