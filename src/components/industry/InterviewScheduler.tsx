import React, { useState } from 'react';
import {
  Calendar,
  Clock,
  MapPin,
  Send,
  CheckCircle2,
  Award,
  UserPlus,
  Building,
  Sparkles
} from 'lucide-react';
import { useApp } from '../../context/AppContext';
import { AudioReaderButton } from '../common/AudioReaderButton';

export const InterviewScheduler: React.FC = () => {
  const {
    selectedCompany,
    interviews,
    addInterviewInvite,
    updateInterviewStatus,
    language
  } = useApp();

  const [candidateName, setCandidateName] = useState<string>('Mohd. Imran Ansari');
  const [candidateCollege, setCandidateCollege] = useState<string>('Govt Polytechnic Gorakhpur');
  const [roleTitle, setRoleTitle] = useState<string>('PLC Automation & Panel Electrician');
  const [scheduledDate, setScheduledDate] = useState<string>('2026-12-24');
  const [scheduledTime, setScheduledTime] = useState<string>('10:30 AM');
  const [mode, setMode] = useState<'In-Person at Factory' | 'Govt ITI Drive' | 'Virtual Video'>('In-Person at Factory');
  const [venue, setVenue] = useState<string>(`${selectedCompany} Workshop, GIDA Gorakhpur`);
  const [salaryOfferInput, setSalaryOfferInput] = useState<Record<string, string>>({});
  const [feedbackToast, setFeedbackToast] = useState<string | null>(null);

  const handleScheduleSubmit = (e: React.FormEvent) => {
    e.preventDefault();
    if (!candidateName.trim() || !roleTitle.trim()) return;

    addInterviewInvite({
      candidateName,
      candidateCollege,
      companyName: selectedCompany,
      roleTitle,
      sector: 'GIDA Industrial Corridor',
      scheduledDate,
      scheduledTime,
      mode,
      venue,
      status: 'Scheduled',
      cmapsBonus: true
    });

    setFeedbackToast(`Interview scheduled for ${candidateName}`);
    setTimeout(() => setFeedbackToast(null), 3000);
  };

  const handleIssueOffer = (id: string) => {
    const sal = salaryOfferInput[id] || '₹21,500 / mo + ₹1,000 CMAPS DBT';
    updateInterviewStatus(id, 'Offer Issued', sal);
  };

  return (
    <div className="space-y-6">
      {/* Header */}
      <div className="bg-navy-900 border border-navy-700/80 rounded-2xl p-4 sm:p-6 shadow-xl flex flex-col lg:flex-row lg:items-center justify-between gap-4">
        <div>
          <span className="px-2.5 py-1 rounded-md text-xs font-bold uppercase tracking-wider bg-blue-500/10 text-blue-400 border border-blue-500/30">
            {language === 'hi' ? 'साक्षात्कार एवं नियुक्ति प्रबंधन' : 'Campus & Shop-Floor Interview Funnel'}
          </span>
          <h2 className="text-xl sm:text-2xl font-bold text-white mt-2 flex items-center gap-2">
            <Calendar className="w-6 h-6 text-blue-400" />
            <span>
              {language === 'hi'
                ? 'साक्षात्कार शेड्यूलर एवं अनंतिम ऑफर लेटर'
                : 'Interview Scheduler & Provisional Offer Dispatcher'}
            </span>
          </h2>
          <p className="text-slate-400 text-xs sm:text-sm mt-1">
            {language === 'hi'
              ? `${selectedCompany} के लिए आईटीआई/पॉलिटेक्निक उम्मीदवारों के ट्रेड टेस्ट और ऑफर जारी करें।`
              : `Schedule hands-on factory trade tests and dispatch CMAPS-eligible offers for ${selectedCompany}.`}
          </p>
        </div>

        <AudioReaderButton
          text={`Interview Scheduler for ${selectedCompany}. Currently tracking ${interviews.length} active candidate interviews and offers.`}
        />
      </div>

      <div className="grid grid-cols-1 lg:grid-cols-12 gap-6">
        {/* Left: Schedule New Interview Form (5 cols) */}
        <form
          onSubmit={handleScheduleSubmit}
          className="lg:col-span-5 bg-navy-900 border border-navy-700/80 rounded-2xl p-5 shadow-xl space-y-4"
        >
          <h3 className="font-bold text-white text-base flex items-center gap-2 border-b border-navy-800 pb-3">
            <UserPlus className="w-4 h-4 text-emerald-400" />
            <span>{language === 'hi' ? 'नया साक्षात्कार निर्धारित करें' : 'Schedule New Trade Interview'}</span>
          </h3>

          <div className="space-y-3 text-xs">
            <div>
              <label className="block text-slate-300 font-semibold mb-1">Candidate Full Name</label>
              <input
                type="text"
                required
                value={candidateName}
                onChange={e => setCandidateName(e.target.value)}
                className="w-full bg-navy-950 border border-navy-700 rounded-xl px-3 py-2 text-white focus:outline-none focus:border-blue-500"
              />
            </div>

            <div>
              <label className="block text-slate-300 font-semibold mb-1">ITI / Polytechnic Institute</label>
              <input
                type="text"
                required
                value={candidateCollege}
                onChange={e => setCandidateCollege(e.target.value)}
                className="w-full bg-navy-950 border border-navy-700 rounded-xl px-3 py-2 text-white focus:outline-none focus:border-blue-500"
              />
            </div>

            <div>
              <label className="block text-slate-300 font-semibold mb-1">Target Factory Role</label>
              <input
                type="text"
                required
                value={roleTitle}
                onChange={e => setRoleTitle(e.target.value)}
                className="w-full bg-navy-950 border border-navy-700 rounded-xl px-3 py-2 text-white focus:outline-none focus:border-blue-500"
              />
            </div>

            <div className="grid grid-cols-2 gap-3">
              <div>
                <label className="block text-slate-300 font-semibold mb-1">Date</label>
                <input
                  type="date"
                  required
                  value={scheduledDate}
                  onChange={e => setScheduledDate(e.target.value)}
                  className="w-full bg-navy-950 border border-navy-700 rounded-xl px-3 py-2 text-white focus:outline-none focus:border-blue-500"
                />
              </div>
              <div>
                <label className="block text-slate-300 font-semibold mb-1">Time Slot</label>
                <input
                  type="text"
                  required
                  value={scheduledTime}
                  onChange={e => setScheduledTime(e.target.value)}
                  className="w-full bg-navy-950 border border-navy-700 rounded-xl px-3 py-2 text-white focus:outline-none focus:border-blue-500"
                />
              </div>
            </div>

            <div>
              <label className="block text-slate-300 font-semibold mb-1">Interview Mode</label>
              <select
                value={mode}
                onChange={e => setMode(e.target.value as typeof mode)}
                className="w-full bg-navy-950 border border-navy-700 rounded-xl px-3 py-2 text-white focus:outline-none focus:border-blue-500"
              >
                <option value="In-Person at Factory">In-Person at Factory</option>
                <option value="Govt ITI Drive">Govt ITI Drive (Chargawan / Sahjanwa)</option>
                <option value="Virtual Video">Virtual Video Screen</option>
              </select>
            </div>

            <div>
              <label className="block text-slate-300 font-semibold mb-1">Venue / Link</label>
              <input
                type="text"
                required
                value={venue}
                onChange={e => setVenue(e.target.value)}
                className="w-full bg-navy-950 border border-navy-700 rounded-xl px-3 py-2 text-white focus:outline-none focus:border-blue-500"
              />
            </div>
          </div>

          <button
            type="submit"
            className="w-full py-2.5 rounded-xl bg-blue-600 hover:bg-blue-500 text-white font-bold text-xs shadow-lg flex items-center justify-center gap-2"
          >
            <Send className="w-3.5 h-3.5" />
            <span>Dispatch Interview Invite</span>
          </button>

          {feedbackToast && (
            <div className="p-2.5 rounded-xl bg-emerald-500/20 border border-emerald-500/40 text-emerald-300 text-xs font-semibold text-center">
              ✓ {feedbackToast}
            </div>
          )}
        </form>

        {/* Right: Active Candidate Pipeline (7 cols) */}
        <div className="lg:col-span-7 bg-navy-900 border border-navy-700/80 rounded-2xl p-5 shadow-xl space-y-4">
          <div className="flex items-center justify-between border-b border-navy-800 pb-3">
            <h3 className="font-bold text-white text-base flex items-center gap-2">
              <Sparkles className="w-4 h-4 text-amber-400" />
              <span>Active Interview & Offer Pipeline ({interviews.length})</span>
            </h3>
          </div>

          <div className="space-y-3">
            {interviews.map(inv => (
              <div key={inv.id} className="p-4 rounded-xl bg-navy-950 border border-navy-800 space-y-3">
                <div className="flex flex-wrap items-start justify-between gap-2">
                  <div>
                    <div className="flex items-center gap-2">
                      <h4 className="text-sm font-bold text-white">{inv.candidateName}</h4>
                      <span className="text-[11px] text-slate-400">({inv.candidateCollege})</span>
                    </div>
                    <p className="text-xs text-blue-300 font-semibold mt-0.5">
                      {inv.roleTitle} · <span className="text-slate-400">{inv.companyName}</span>
                    </p>
                  </div>

                  <span
                    className={`px-2.5 py-0.5 rounded-full text-[10px] font-bold uppercase ${
                      inv.status === 'Accepted'
                        ? 'bg-emerald-500/20 text-emerald-300 border border-emerald-500/40'
                        : inv.status === 'Offer Issued'
                          ? 'bg-amber-500/20 text-amber-300 border border-amber-500/40'
                          : 'bg-blue-500/20 text-blue-300 border border-blue-500/40'
                    }`}
                  >
                    {inv.status}
                  </span>
                </div>

                <div className="flex flex-wrap items-center gap-3 text-[11px] text-slate-400">
                  <span className="flex items-center gap-1">
                    <Clock className="w-3 h-3" /> {inv.scheduledDate} at {inv.scheduledTime}
                  </span>
                  <span className="flex items-center gap-1">
                    <MapPin className="w-3 h-3" /> {inv.mode}
                  </span>
                  <span className="flex items-center gap-1">
                    <Building className="w-3 h-3" /> {inv.venue}
                  </span>
                </div>

                {inv.status === 'Scheduled' && (
                  <div className="flex flex-col sm:flex-row gap-2 pt-2 border-t border-navy-900">
                    <input
                      type="text"
                      placeholder="Offer package (default ₹21,500 + CMAPS)"
                      value={salaryOfferInput[inv.id] || ''}
                      onChange={e =>
                        setSalaryOfferInput(prev => ({ ...prev, [inv.id]: e.target.value }))
                      }
                      className="flex-1 bg-navy-900 border border-navy-700 rounded-lg px-2.5 py-1.5 text-xs text-white focus:outline-none focus:border-emerald-500"
                    />
                    <button
                      onClick={() => handleIssueOffer(inv.id)}
                      className="px-3 py-1.5 rounded-lg bg-emerald-600 hover:bg-emerald-500 text-white text-xs font-bold flex items-center justify-center gap-1"
                    >
                      <Award className="w-3.5 h-3.5" />
                      <span>Mark Passed & Issue Offer</span>
                    </button>
                  </div>
                )}

                {inv.offeredSalary && (
                  <div className="text-xs text-emerald-400 font-semibold flex items-center gap-1.5 pt-1">
                    <CheckCircle2 className="w-3.5 h-3.5" />
                    <span>Dispatched Offer: {inv.offeredSalary}</span>
                  </div>
                )}
              </div>
            ))}
          </div>
        </div>
      </div>
    </div>
  );
};
