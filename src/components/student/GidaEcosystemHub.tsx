import React, { useState } from 'react';
import {
  MapPin,
  Building2,
  Wrench,
  Calendar,
  Clock,
  Ticket,
  Bus,
  CheckCircle2,
  Factory,
  ArrowRight,
  Sparkles,
  PhoneCall
} from 'lucide-react';
import { useApp } from '../../context/AppContext';
import { useAuth } from '../../context/AuthContext';
import { AudioReaderButton } from '../common/AudioReaderButton';

interface GidaUnitInfo {
  name: string;
  sector: string;
  plotNo: string;
  specialtyEn: string;
  specialtyHi: string;
  perks: string[];
  shifts: string;
  hrContact: string;
}

const GIDA_FACTORIES: GidaUnitInfo[] = [
  {
    name: 'Gallantt Ispat Limited',
    sector: 'Sector 13 Heavy Engineering',
    plotNo: 'Plot 1-4, Sector 13, GIDA',
    specialtyEn: 'Sponge Iron, Steel Billets, TMT Bars & CNC Maintenance Shop',
    specialtyHi: 'स्पंज आयरन, स्टील बिलेट्स, टीएमटी बार और सीएनसी मेंटेनेंस शॉप',
    perks: ['Free Factory Canteen', 'Safety PPE Kit', 'CMAPS +₹1,000 DBT'],
    shifts: '3 Shifts (A: 6AM-2PM · B: 2PM-10PM · C: 10PM-6AM)',
    hrContact: 'hr-desk@gallantt-gida.demo'
  },
  {
    name: 'Purvanchal Polymers Pvt Ltd',
    sector: 'Sector 27 Plastic Park',
    plotNo: 'Plot 42, Sector 27, GIDA',
    specialtyEn: 'PET Bottle Preform Injection Molding, Blow Molding & Extrusion',
    specialtyHi: 'पीईटी प्रीफॉर्म इंजेक्शन मोल्डिंग, ब्लो मोल्डिंग और एक्सट्रूज़न',
    perks: ['Dormitory for Outstation ITI Youth', 'Overtime Pay', 'CMAPS +₹1,000 DBT'],
    shifts: '2 Shifts (Day: 8AM-5PM · Night: 8PM-5AM)',
    hrContact: 'careers@purvanchalpolymers.demo'
  },
  {
    name: 'Ankur Transformers & Electricals',
    sector: 'Sector 15 Food and Transformers',
    plotNo: 'Plot 18, Sector 15, GIDA',
    specialtyEn: 'Distribution Transformers, HV Winding & Delta PLC Panel Wiring',
    specialtyHi: 'डिस्ट्रीब्यूशन ट्रांसफार्मर, एचवी वाइंडिंग और डेल्टा पीएलसी पैनल वायरिंग',
    perks: ['ITI Apprenticeship Stipend', 'Transport Allowance', 'PF/ESIC'],
    shifts: 'General Shift (9AM-6PM)',
    hrContact: 'talent@ankurtransformers.demo'
  },
  {
    name: 'Sahjanwa PolyFab & Textile Mills',
    sector: 'Sahjanwa Textile Park',
    plotNo: 'Unit 9, Textile Park, Sahjanwa',
    specialtyEn: 'High-Speed Air-Jet Looms, Fabric QA Lab & Pneumatic Drives',
    specialtyHi: 'हाई-स्पीड एयर-जेट लूम, फैब्रिक क्यूए लैब और न्यूमैटिक ड्राइव्स',
    perks: ['Women-Friendly Shuttle', 'Subsidized Meals', 'CMAPS +₹1,000 DBT'],
    shifts: '2 Shifts (7AM-3:30PM · 3:30PM-12AM)',
    hrContact: 'jobs@sahjanwapolyfab.demo'
  }
];

const ITI_LABS = [
  { institute: 'Govt ITI Chargawan', lab: 'Fanuc CNC Milling & Turning Workshop' },
  { institute: 'Govt ITI Chargawan', lab: 'CMM & GD&T Quality Metrology Bench' },
  { institute: 'Govt ITI Sahjanwa', lab: 'CIPET Injection Molding & Hydraulics Lab' },
  { institute: 'Govt Polytechnic Gorakhpur', lab: 'Delta PLC & Industrial Sensor Automation Lab' }
];

const TRANSIT_ROUTES = [
  { origin: 'Gorakhpur Jn / Railway Station', distance: '14 km', time: '25 mins', mode: 'e-Bus / GIDA Factory Shuttle (NH-28)' },
  { origin: 'Govt ITI Chargawan', distance: '19 km', time: '32 mins', mode: 'Gorakhpur Bypass Express Bus' },
  { origin: 'Govt ITI Sahjanwa', distance: '3.5 km', time: '8 mins', mode: 'E-Rickshaw / Direct Sector Link' },
  { origin: 'Pipraich & Jungle Dhusan', distance: '24 km', time: '40 mins', mode: 'UPSRTC Rural Skill Shuttle' },
  { origin: 'Sant Kabir Nagar (Khalilabad)', distance: '22 km', time: '30 mins', mode: 'NH-27 Direct Industrial Bus' }
];

export const GidaEcosystemHub: React.FC<{ onGoToJobs?: () => void }> = ({ onGoToJobs }) => {
  const { labBookings, bookLabSlot, language } = useApp();
  const { currentUser } = useAuth();

  const [selectedLabIdx, setSelectedLabIdx] = useState<number>(0);
  const [slotDate, setSlotDate] = useState<string>('2026-12-23');
  const [slotTime, setSlotTime] = useState<string>('10:00 AM - 01:00 PM');
  const [bookedToast, setBookedToast] = useState<string | null>(null);
  const [selectedOriginIdx, setSelectedOriginIdx] = useState<number>(0);

  const handleBookSlot = (e: React.FormEvent) => {
    e.preventDefault();
    const chosen = ITI_LABS[selectedLabIdx] || ITI_LABS[0];
    const ticket = bookLabSlot({
      institute: chosen.institute,
      labName: chosen.lab,
      slotDate,
      slotTime,
      studentName: currentUser?.name || 'Utkarsh Vishwakarma'
    });
    setBookedToast(`${ticket.ticketCode} — ${chosen.lab}`);
    setTimeout(() => setBookedToast(null), 4000);
  };

  return (
    <div className="space-y-6">
      {/* Header Banner */}
      <div className="bg-navy-900 border border-navy-700/80 rounded-2xl p-4 sm:p-6 shadow-xl flex flex-col lg:flex-row lg:items-center justify-between gap-4">
        <div>
          <span className="px-2.5 py-1 rounded-md text-xs font-bold uppercase tracking-wider bg-emerald-500/10 text-emerald-400 border border-emerald-500/30">
            {language === 'hi' ? 'चरण 07: गिडा फैक्ट्री डायरेक्टरी एवं लैब बुकिंग' : 'Step 07: GIDA Factory Directory & ITI Lab Pass'}
          </span>
          <h2 className="text-xl sm:text-2xl font-bold text-white mt-2 flex items-center gap-2">
            <Factory className="w-6 h-6 text-emerald-400" />
            <span>
              {language === 'hi'
                ? 'गिडा औद्योगिक इकाइयां, आईटीआई लैब स्लॉट और शटल रूट'
                : 'GIDA Factory Corridor, ITI Lab Booking & Shuttle Routes'}
            </span>
          </h2>
          <p className="text-slate-400 text-xs sm:text-sm mt-1">
            {language === 'hi'
              ? 'सरकारी आईटीआई में प्रैक्टिकल मशीन स्लॉट बुक करें और अपनी निकटतम गिडा फैक्ट्री शिफ्ट व शटल देखें।'
              : 'Book hands-on CNC/PLC/Molding workshop hours at Govt ITIs and explore factory shifts across Sectors 13, 15, 27 & Sahjanwa.'}
          </p>
        </div>

        <AudioReaderButton
          text={
            language === 'hi'
              ? 'गिडा औद्योगिक डायरेक्टरी और आईटीआई लैब बुकिंग पोर्टल। राजकीय आईटीआई चरगांवा और सहजनवां में तुरंत प्रैक्टिकल लैब स्लॉट बुक करें।'
              : 'GIDA Factory Directory and ITI Lab Slot Booking portal. Reserve hands-on machine practice slots at Govt ITI Chargawan and Sahjanwa.'
          }
        />
      </div>

      {/* Top Row: ITI Workshop Slot Booking + Active Pass Tickets */}
      <div className="grid grid-cols-1 lg:grid-cols-12 gap-6">
        {/* Book Practical Workshop Slot (6 cols) */}
        <form
          onSubmit={handleBookSlot}
          className="lg:col-span-6 bg-navy-900 border border-navy-700/80 rounded-2xl p-5 shadow-xl space-y-4"
        >
          <div className="flex items-center justify-between border-b border-navy-800 pb-3">
            <h3 className="font-bold text-white text-base flex items-center gap-2">
              <Wrench className="w-4 h-4 text-emerald-400" />
              <span>{language === 'hi' ? 'निःशुल्क आईटीआई प्रैक्टिकल लैब स्लॉट बुक करें' : 'Book Free ITI Practical Lab Slot'}</span>
            </h3>
            <span className="px-2 py-0.5 rounded text-[10px] font-bold bg-emerald-500/20 text-emerald-300 border border-emerald-500/30">
              UPSDM Free Access
            </span>
          </div>

          <div className="space-y-3 text-xs">
            <div>
              <label className="block text-slate-300 font-semibold mb-1">
                {language === 'hi' ? 'संस्थान और वर्कशॉप चुनें' : 'Select Govt ITI Institute & Lab'}
              </label>
              <select
                value={selectedLabIdx}
                onChange={e => setSelectedLabIdx(Number(e.target.value))}
                className="w-full bg-navy-950 border border-navy-700 rounded-xl px-3 py-2.5 text-white focus:outline-none focus:border-emerald-500"
              >
                {ITI_LABS.map((item, idx) => (
                  <option key={idx} value={idx}>
                    {item.institute} — {item.lab}
                  </option>
                ))}
              </select>
            </div>

            <div className="grid grid-cols-1 sm:grid-cols-2 gap-3">
              <div>
                <label className="block text-slate-300 font-semibold mb-1">Practice Date</label>
                <input
                  type="date"
                  required
                  value={slotDate}
                  onChange={e => setSlotDate(e.target.value)}
                  className="w-full bg-navy-950 border border-navy-700 rounded-xl px-3 py-2 text-white focus:outline-none focus:border-emerald-500"
                />
              </div>
              <div>
                <label className="block text-slate-300 font-semibold mb-1">Workshop Shift</label>
                <select
                  value={slotTime}
                  onChange={e => setSlotTime(e.target.value)}
                  className="w-full bg-navy-950 border border-navy-700 rounded-xl px-3 py-2 text-white focus:outline-none focus:border-emerald-500"
                >
                  <option value="10:00 AM - 01:00 PM">Morning (10:00 AM - 01:00 PM)</option>
                  <option value="02:00 PM - 05:00 PM">Afternoon (02:00 PM - 05:00 PM)</option>
                  <option value="05:30 PM - 07:30 PM">Evening Upskilling Batch</option>
                </select>
              </div>
            </div>
          </div>

          <button
            type="submit"
            className="w-full py-2.5 rounded-xl bg-gradient-to-r from-emerald-600 to-teal-500 hover:from-emerald-500 hover:to-teal-400 text-white font-bold text-xs shadow-lg flex items-center justify-center gap-2"
          >
            <Ticket className="w-4 h-4" />
            <span>{language === 'hi' ? 'कन्फर्म लैब पास जेनरेट करें' : 'Confirm Lab Slot & Generate E-Pass'}</span>
          </button>

          {bookedToast && (
            <div className="p-2.5 rounded-xl bg-emerald-500/20 border border-emerald-500/40 text-emerald-300 text-xs font-semibold flex items-center gap-2">
              <CheckCircle2 className="w-4 h-4 flex-shrink-0" />
              <span>Pass Generated: {bookedToast}</span>
            </div>
          )}
        </form>

        {/* Active Lab Tickets + Commute Shuttle Finder (6 cols) */}
        <div className="lg:col-span-6 space-y-6">
          <div className="bg-navy-900 border border-navy-700/80 rounded-2xl p-5 shadow-xl space-y-3">
            <h3 className="font-bold text-white text-base flex items-center gap-2">
              <Ticket className="w-4 h-4 text-amber-400" />
              <span>Your Active ITI Workshop Passes ({labBookings.length})</span>
            </h3>
            <div className="space-y-2 max-h-44 overflow-y-auto">
              {labBookings.map(b => (
                <div
                  key={b.id}
                  className="p-3 rounded-xl bg-navy-950 border border-emerald-500/30 flex items-center justify-between gap-2 text-xs"
                >
                  <div>
                    <span className="font-bold text-white block">{b.labName}</span>
                    <span className="text-[11px] text-slate-400">
                      {b.institute} · <Calendar className="w-3 h-3 inline" /> {b.slotDate} ({b.slotTime})
                    </span>
                  </div>
                  <span className="px-2.5 py-1 rounded-lg bg-emerald-950 text-emerald-300 border border-emerald-500/40 font-mono font-bold text-[11px] flex-shrink-0">
                    {b.ticketCode}
                  </span>
                </div>
              ))}
            </div>
          </div>

          {/* Commute & Shuttle Estimator */}
          <div className="bg-navy-900 border border-navy-700/80 rounded-2xl p-5 shadow-xl space-y-3">
            <h3 className="font-bold text-white text-base flex items-center gap-2">
              <Bus className="w-4 h-4 text-blue-400" />
              <span>{language === 'hi' ? 'गोरखपुर -> गिडा शटल एवं दूरी' : 'Gorakhpur to GIDA Commute & Shuttle Planner'}</span>
            </h3>
            <select
              value={selectedOriginIdx}
              onChange={e => setSelectedOriginIdx(Number(e.target.value))}
              className="w-full bg-navy-950 border border-navy-700 rounded-xl px-3 py-2 text-xs text-white focus:outline-none focus:border-blue-500"
            >
              {TRANSIT_ROUTES.map((r, i) => (
                <option key={i} value={i}>
                  From: {r.origin}
                </option>
              ))}
            </select>

            <div className="p-3.5 rounded-xl bg-navy-950 border border-blue-500/30 grid grid-cols-3 gap-2 text-xs">
              <div>
                <span className="text-[10px] text-slate-400 block">Distance</span>
                <strong className="text-emerald-400">{TRANSIT_ROUTES[selectedOriginIdx].distance}</strong>
              </div>
              <div>
                <span className="text-[10px] text-slate-400 block">Est. Travel</span>
                <strong className="text-white">{TRANSIT_ROUTES[selectedOriginIdx].time}</strong>
              </div>
              <div>
                <span className="text-[10px] text-slate-400 block">Transit Mode</span>
                <span className="text-blue-300 font-semibold block truncate" title={TRANSIT_ROUTES[selectedOriginIdx].mode}>
                  {TRANSIT_ROUTES[selectedOriginIdx].mode}
                </span>
              </div>
            </div>
          </div>
        </div>
      </div>

      {/* Bottom Row: Registered GIDA Factories Grid */}
      <div className="bg-navy-900 border border-navy-700/80 rounded-2xl p-5 shadow-xl space-y-4">
        <div className="flex items-center justify-between border-b border-navy-800 pb-3">
          <h3 className="font-bold text-white text-base flex items-center gap-2">
            <Building2 className="w-5 h-5 text-emerald-400" />
            <span>{language === 'hi' ? 'प्रमुख गिडा विनिर्माण इकाइयां एवं सुविधाएं' : 'Verified GIDA Factory Corridor Directory'}</span>
          </h3>
          <span className="text-xs text-emerald-400 font-semibold flex items-center gap-1">
            <Sparkles className="w-3.5 h-3.5" /> 4 Flagship Corridors
          </span>
        </div>

        <div className="grid grid-cols-1 md:grid-cols-2 gap-4">
          {GIDA_FACTORIES.map(unit => (
            <div key={unit.name} className="p-4 rounded-xl bg-navy-950 border border-navy-800 hover:border-emerald-500/40 transition space-y-3">
              <div className="flex items-start justify-between gap-2">
                <div>
                  <h4 className="font-bold text-white text-sm sm:text-base">{unit.name}</h4>
                  <p className="text-xs text-emerald-400 font-semibold flex items-center gap-1 mt-0.5">
                    <MapPin className="w-3.5 h-3.5" />
                    <span>{unit.plotNo} ({unit.sector})</span>
                  </p>
                </div>
              </div>

              <p className="text-xs text-slate-300">
                {language === 'hi' ? unit.specialtyHi : unit.specialtyEn}
              </p>

              <div className="flex flex-wrap gap-1.5">
                {unit.perks.map(perk => (
                  <span key={perk} className="px-2 py-0.5 rounded text-[10px] font-semibold bg-navy-900 text-teal-300 border border-teal-500/30">
                    ✓ {perk}
                  </span>
                ))}
              </div>

              <div className="pt-2 border-t border-navy-900 flex flex-wrap items-center justify-between gap-2 text-[11px] text-slate-400">
                <span className="flex items-center gap-1">
                  <Clock className="w-3 h-3 text-amber-400" /> {unit.shifts}
                </span>
                {onGoToJobs && (
                  <button
                    onClick={onGoToJobs}
                    className="flex items-center gap-1 text-emerald-400 hover:text-emerald-300 font-bold"
                  >
                    <span>Open Jobs</span>
                    <ArrowRight className="w-3 h-3" />
                  </button>
                )}
              </div>
              <div className="text-[10px] text-slate-500 flex items-center gap-1">
                <PhoneCall className="w-3 h-3" /> HR Desk: {unit.hrContact}
              </div>
            </div>
          ))}
        </div>
      </div>
    </div>
  );
};
