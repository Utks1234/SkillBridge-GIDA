import React, { useState, useEffect } from 'react';
import {
  CheckCircle2,
  XCircle,
  Sparkles,
  Clock,
  Award,
  Mic,
  Send,
  RotateCcw,
  ShieldCheck,
  Target,
  BrainCircuit,
  Building
} from 'lucide-react';
import { useApp } from '../../context/AppContext';
import { AudioReaderButton } from '../common/AudioReaderButton';

interface QuizQuestion {
  id: string;
  track: 'cnc' | 'plastic' | 'plc';
  questionEn: string;
  questionHi: string;
  options: { en: string; hi: string }[];
  correctIndex: number;
  explanationEn: string;
  explanationHi: string;
  skillId: string;
}

const QUIZ_BANK: QuizQuestion[] = [
  {
    id: 'q1',
    track: 'cnc',
    questionEn: 'In Fanuc CNC programming, which G-code commands rapid linear positioning without cutting?',
    questionHi: 'फैनुक सीएनसी प्रोग्रामिंग में, बिना कटिंग के तेज़ लीनियर पोजिशनिंग के लिए कौन-सा G-कोड उपयोग होता है?',
    options: [
      { en: 'G01 (Linear Feed)', hi: 'G01 (लीनियर फीड)' },
      { en: 'G00 (Rapid Traverse)', hi: 'G00 (रैपिड ट्रैवर्स)' },
      { en: 'G02 (Circular CW)', hi: 'G02 (सर्कुलर क्लॉकवाइज)' },
      { en: 'G28 (Home Return)', hi: 'G28 (होम रिटर्न)' }
    ],
    correctIndex: 1,
    explanationEn: 'G00 moves the tool at maximum machine speed to position above the workpiece before feed cutting begins.',
    explanationHi: 'G00 कटिंग शुरू होने से पहले टूल को अधिकतम गति से निर्धारित स्थान पर ले जाता है।',
    skillId: 'cnc_gcode'
  },
  {
    id: 'q2',
    track: 'cnc',
    questionEn: 'Which M-code stops spindle rotation and ends the CNC program while resetting to the top?',
    questionHi: 'कौन-सा M-कोड स्पिंडल को रोककर सीएनसी प्रोग्राम को समाप्त और रीसेट करता है?',
    options: [
      { en: 'M03', hi: 'M03' },
      { en: 'M08', hi: 'M08' },
      { en: 'M30', hi: 'M30' },
      { en: 'M06', hi: 'M06' }
    ],
    correctIndex: 2,
    explanationEn: 'M30 executes Program End and Rewind; M06 is Tool Change and M08 turns Coolant ON.',
    explanationHi: 'M30 प्रोग्राम को समाप्त कर रीसेट करता है; M06 टूल चेंज और M08 कूलेंट चालू करने के लिए है।',
    skillId: 'cnc_vmc_operation'
  },
  {
    id: 'q3',
    track: 'cnc',
    questionEn: 'Before inspecting a hot steel billet or entering a Gallantt CNC shop floor, what is mandatory?',
    questionHi: 'गैलेंट सीएनसी शॉप फ्लोर में प्रवेश करने से पहले कौन-सा सुरक्षा नियम अनिवार्य है?',
    options: [
      { en: 'PPE Helmet, Safety Goggles & Steel-Toe Boots', hi: 'पीपीई हेलमेट, सेफ्टी गॉगल्स और स्टील-टो बूट्स' },
      { en: 'Loose cotton gloves near rotating chuck', hi: 'घूमते चक के पास ढीले सूती दस्ताने' },
      { en: 'Turning off emergency interlocks', hi: 'आपातकालीन इंटरलॉक बंद करना' },
      { en: 'Open sandals for ventilation', hi: 'हवा के लिए खुले सैंडल' }
    ],
    correctIndex: 0,
    explanationEn: 'OSHA/GIDA industrial safety mandates safety glasses, steel-toe boots, and zero loose clothing near rotating spindles.',
    explanationHi: 'औद्योगिक सुरक्षा नियमों के तहत सेफ्टी गॉगल्स, स्टील-टो जूते और हेलमेट अनिवार्य हैं।',
    skillId: 'industrial_safety_ppe'
  },
  {
    id: 'q4',
    track: 'plastic',
    questionEn: 'In PET preform injection molding (GIDA Sector 27), what primarily causes short-shot defects?',
    questionHi: 'पीईटी प्रीफॉर्म इंजेक्शन मोल्डिंग (सेक्टर 27) में शॉर्ट-शॉट दोष का मुख्य कारण क्या है?',
    options: [
      { en: 'Excessive cooling time', hi: 'अधिक कूलिंग समय' },
      { en: 'Low injection pressure or insufficient melt shot size', hi: 'कम इंजेक्शन प्रेशर या अपर्याप्त मेल्ट शॉट मात्रा' },
      { en: 'High clamp tonnage', hi: 'अधिक क्लैम्प टनेज' },
      { en: 'Clean mold vents', hi: 'साफ़ मोल्ड वेंट्स' }
    ],
    correctIndex: 1,
    explanationEn: 'Short-shots occur when molten polymer solidifies before completely filling the mold cavity due to low pressure/shot volume.',
    explanationHi: 'कम इंजेक्शन दबाव या कम मेल्ट मात्रा के कारण मोल्ड कैविटी पूरी तरह न भर पाने से शॉर्ट-शॉट होता है।',
    skillId: 'cnc_gcode'
  },
  {
    id: 'q5',
    track: 'plc',
    questionEn: 'For emergency conveyor interlocks in a transformer plant, which switch logic is safest?',
    questionHi: 'ट्रांसफार्मर प्लांट में कन्वेयर इमरजेंसी इंटरलॉक के लिए कौन-सा लॉजिक सबसे सुरक्षित है?',
    options: [
      { en: 'Normally Closed (NC) fail-safe stop circuit', hi: 'नॉर्मली क्लोज़्ड (NC) फेल-सेफ स्टॉप सर्किट' },
      { en: 'Normally Open (NO) without latch', hi: 'बिना लैच वाला नॉर्मली ओपन (NO)' },
      { en: 'Bypass timer relay', hi: 'बायपास टाइमर रिले' },
      { en: 'Manual toggle on motor shaft', hi: 'मोटर शाफ्ट पर मैनुअल टॉगल' }
    ],
    correctIndex: 0,
    explanationEn: 'An NC contact ensures any wire break or pressed E-Stop immediately halts the PLC output safely.',
    explanationHi: 'NC कॉन्टैक्ट यह सुनिश्चित करता है कि तार टूटने या E-Stop दबाने पर मशीन तुरंत सुरक्षित रूप से रुक जाए।',
    skillId: 'gdt_inspection'
  }
];

interface InterviewPrompt {
  id: string;
  company: string;
  role: string;
  questionEn: string;
  questionHi: string;
  keywords: string[];
  modelAnswerEn: string;
  modelAnswerHi: string;
}

const INTERVIEW_PROMPTS: InterviewPrompt[] = [
  {
    id: 'int_q1',
    company: 'Gallantt Ispat Limited (Sector 13)',
    role: 'CNC & VMC Operator',
    questionEn: 'A batch of mild steel flanges shows +/-0.08mm dimensional variation on outer diameter. How do you diagnose and correct it on a VMC?',
    questionHi: 'माइल्ड स्टील फ्लैंज के बैच में बाहरी व्यास पर +/-0.08mm का अंतर आ रहा है। आप VMC पर इसे कैसे जांचेंगे और ठीक करेंगे?',
    keywords: ['wear', 'offset', 'vernier', 'micrometer', 'tool', 'coolant', 'chuck', 'zero'],
    modelAnswerEn: 'Measure part with calibrated micrometer, inspect insert tool wear, adjust tool wear offset (Geometry/Wear screen in Fanuc), verify spindle coolant pressure, and check work-holding fixture clamping.',
    modelAnswerHi: 'माइक्रोमीटर से माप लें, टूल इन्सर्ट की घिसावट (Tool Wear) जांचें, फैनुक में वियर ऑफसेट एडजस्ट करें, कूलेंट प्रेशर और फिक्स्चर क्लैम्पिंग जांचें।'
  },
  {
    id: 'int_q2',
    company: 'Purvanchal Polymers (Sector 27)',
    role: 'Injection Mold Technician',
    questionEn: 'How do you eliminate flash (excess plastic edge) along the parting line of an injection molded crate?',
    questionHi: 'इंजेक्शन मोल्डेड क्रेट के पार्टिंग लाइन पर आने वाले अतिरिक्त प्लास्टिक (Flash) को आप कैसे समाप्त करेंगे?',
    keywords: ['clamp', 'tonnage', 'pressure', 'temperature', 'mold', 'vent', 'injection'],
    modelAnswerEn: 'Increase mold clamping tonnage, slightly reduce injection holding pressure and barrel melt temperature, and inspect the mold parting surface for wear or debris.',
    modelAnswerHi: 'मोल्ड क्लैम्पिंग टनेज बढ़ाएं, इंजेक्शन होल्डिंग प्रेशर और मेल्ट तापमान थोड़ा कम करें, तथा मोल्ड पार्टिंग लाइन की सफाई और घिसावट जांचें।'
  },
  {
    id: 'int_q3',
    company: 'Ankur Transformers (Sector 15)',
    role: 'PLC Automation Electrician',
    questionEn: 'Why do we use a 4-20 mA analog signal instead of 0-10 V for industrial temperature sensors over long factory cables?',
    questionHi: 'लंबे फैक्ट्री केबल पर तापमान सेंसर के लिए 0-10V के बजाय 4-20 mA एनालॉग सिग्नल क्यों उपयोग किया जाता है?',
    keywords: ['noise', 'voltage', 'drop', 'live', 'zero', 'wire', 'distance', 'current'],
    modelAnswerEn: '4-20 mA current loop does not suffer voltage drop over long cable runs, resists EMI noise near HV transformers, and 4 mA "live zero" immediately detects a broken sensor wire.',
    modelAnswerHi: '4-20 mA करंट लूप में लंबी केबल पर वोल्टेज ड्रॉप नहीं होता, इलेक्ट्रोमैग्नेटिक शोर का असर नहीं होता और 4 mA से टूटे तार (Wire Break) का तुरंत पता चलता है।'
  }
];

export const SkillQuizAndInterview: React.FC = () => {
  const { language, recordQuizAttempt, quizHistory } = useApp();

  // Quiz State
  const [selectedAnswers, setSelectedAnswers] = useState<Record<string, number>>({});
  const [quizSubmitted, setQuizSubmitted] = useState<boolean>(false);
  const [secondsLeft, setSecondsLeft] = useState<number>(180);

  // Mock Interview State
  const [activePromptIndex, setActivePromptIndex] = useState<number>(0);
  const [candidateReply, setCandidateReply] = useState<string>('');
  const [interviewFeedback, setInterviewFeedback] = useState<{
    score: number;
    matchedKeywords: string[];
    note: string;
  } | null>(null);

  useEffect(() => {
    if (quizSubmitted || secondsLeft <= 0) return;
    const timer = setInterval(() => {
      setSecondsLeft(prev => (prev > 0 ? prev - 1 : 0));
    }, 1000);
    return () => clearInterval(timer);
  }, [quizSubmitted, secondsLeft]);

  const handleSelectOption = (qId: string, optionIdx: number) => {
    if (quizSubmitted) return;
    setSelectedAnswers(prev => ({ ...prev, [qId]: optionIdx }));
  };

  const handleSubmitQuiz = () => {
    let correctCount = 0;
    const boosted: string[] = [];
    QUIZ_BANK.forEach(q => {
      if (selectedAnswers[q.id] === q.correctIndex) {
        correctCount++;
        if (!boosted.includes(q.skillId)) boosted.push(q.skillId);
      }
    });
    const pct = Math.round((correctCount / QUIZ_BANK.length) * 100);
    setQuizSubmitted(true);

    recordQuizAttempt({
      tradeCategory: 'GIDA Multi-Sector Trade Assessment',
      score: correctCount,
      totalQuestions: QUIZ_BANK.length,
      percentage: pct,
      skillsBoosted: boosted
    });
  };

  const handleResetQuiz = () => {
    setSelectedAnswers({});
    setQuizSubmitted(false);
    setSecondsLeft(180);
  };

  const activePrompt = INTERVIEW_PROMPTS[activePromptIndex];

  const handleEvaluateInterview = (e: React.FormEvent) => {
    e.preventDefault();
    if (!candidateReply.trim()) return;

    const lower = candidateReply.toLowerCase();
    const matched = activePrompt.keywords.filter(kw => lower.includes(kw));
    const score = Math.min(100, Math.max(35, Math.round((matched.length / 4) * 100)));

    setInterviewFeedback({
      score,
      matchedKeywords: matched,
      note:
        score >= 75
          ? language === 'hi'
            ? 'उत्कृष्ट तकनीकी उत्तर! आप फैक्ट्री शॉप-फ्लोर साक्षात्कार के लिए तैयार हैं।'
            : 'Strong technical answer! Ready for GIDA Shop-Floor Technical Round.'
          : language === 'hi'
            ? 'अच्छा प्रयास। नीचे दिए गए मॉडल उत्तर के मुख्य तकनीकी बिंदुओं को शामिल करें।'
            : 'Good attempt. Include the calibration/safety steps shown in the industry model answer below.'
    });
  };

  const formatTimer = (sec: number) => {
    const m = Math.floor(sec / 60);
    const s = sec % 60;
    return `${m}:${s.toString().padStart(2, '0')}`;
  };

  const currentScore = QUIZ_BANK.reduce(
    (acc, q) => acc + (selectedAnswers[q.id] === q.correctIndex ? 1 : 0),
    0
  );

  return (
    <div className="space-y-6">
      {/* Header Banner */}
      <div className="bg-navy-900 border border-navy-700/80 rounded-2xl p-4 sm:p-6 shadow-xl">
        <div className="flex flex-col lg:flex-row lg:items-center justify-between gap-4">
          <div>
            <div className="flex items-center gap-2">
              <span className="px-2.5 py-1 rounded-md text-xs font-bold uppercase tracking-wider bg-emerald-500/10 text-emerald-400 border border-emerald-500/30">
                {language === 'hi' ? 'चरण 05: कौशल परीक्षण एवं मॉक इंटरव्यू' : 'Step 05: Live Trade Quiz & Mock Interview'}
              </span>
              <span className="px-2 py-0.5 rounded text-[11px] font-semibold bg-purple-500/15 text-purple-300 border border-purple-500/30">
                Auto-Updates Skill Radar
              </span>
            </div>
            <h2 className="text-xl sm:text-2xl font-bold text-white mt-2 flex items-center gap-2">
              <BrainCircuit className="w-6 h-6 text-emerald-400" />
              <span>
                {language === 'hi'
                  ? 'ऑनलाइन ट्रेड कौशल परीक्षा एवं AI साक्षात्कार अभ्यास'
                  : 'Verified Trade Skill Test & GIDA Factory Mock Interview'}
              </span>
            </h2>
            <p className="text-slate-400 text-xs sm:text-sm mt-1">
              {language === 'hi'
                ? '60%+ अंक प्राप्त करने पर आपका कौशल स्कोर कार्ड और मैच % स्वतः अपग्रेड हो जाता है।'
                : 'Score 60%+ in the timed practical quiz to automatically boost your verified Skill Radar & Job Match %.'}
            </p>
          </div>

          <div className="flex items-center gap-3">
            <div className="px-3.5 py-2 rounded-xl bg-navy-950 border border-navy-800 flex items-center gap-2">
              <Clock className={`w-4 h-4 ${secondsLeft < 30 ? 'text-red-400 animate-pulse' : 'text-emerald-400'}`} />
              <div className="text-xs">
                <span className="text-slate-400 block text-[10px]">Quiz Timer</span>
                <span className="font-mono font-bold text-white">{formatTimer(secondsLeft)}</span>
              </div>
            </div>

            <div className="px-3.5 py-2 rounded-xl bg-navy-950 border border-navy-800 text-xs">
              <span className="text-slate-400 block text-[10px]">Attempts</span>
              <span className="font-mono font-bold text-emerald-400">{quizHistory.length} Logged</span>
            </div>
          </div>
        </div>
      </div>

      {/* Main Two-Column Grid: Timed Trade Quiz + AI Mock Interview */}
      <div className="grid grid-cols-1 lg:grid-cols-12 gap-6">
        {/* Left: Trade Skill Quiz (7 cols) */}
        <div className="lg:col-span-7 bg-navy-900 border border-navy-700/80 rounded-2xl p-5 shadow-xl space-y-5">
          <div className="flex items-center justify-between border-b border-navy-800 pb-3">
            <h3 className="font-bold text-white text-base flex items-center gap-2">
              <Target className="w-4 h-4 text-emerald-400" />
              <span>{language === 'hi' ? 'गिडा तकनीकी ट्रेड प्रश्नोत्तरी (5 प्रश्न)' : 'GIDA Practical Trade Assessment (5 MCQs)'}</span>
            </h3>
            {quizSubmitted && (
              <button
                onClick={handleResetQuiz}
                className="flex items-center gap-1 text-xs font-bold text-emerald-400 hover:text-emerald-300"
              >
                <RotateCcw className="w-3.5 h-3.5" />
                <span>Retake</span>
              </button>
            )}
          </div>

          <div className="space-y-4">
            {QUIZ_BANK.map((q, idx) => {
              const userChoice = selectedAnswers[q.id];
              const isCorrect = userChoice === q.correctIndex;

              return (
                <div key={q.id} className="p-4 rounded-xl bg-navy-950/90 border border-navy-800 space-y-3">
                  <div className="flex items-start justify-between gap-2">
                    <p className="text-xs sm:text-sm font-semibold text-white leading-snug">
                      <span className="text-emerald-400 font-mono mr-1.5">Q{idx + 1}.</span>
                      {language === 'hi' ? q.questionHi : q.questionEn}
                    </p>
                    <span className="px-2 py-0.5 rounded text-[10px] uppercase font-bold bg-navy-900 text-slate-400 border border-navy-700 flex-shrink-0">
                      {q.track}
                    </span>
                  </div>

                  <div className="grid grid-cols-1 sm:grid-cols-2 gap-2">
                    {q.options.map((opt, optIdx) => {
                      const isSelected = userChoice === optIdx;
                      let btnStyle = 'bg-navy-900 border-navy-700 text-slate-300 hover:border-emerald-500/60';
                      if (quizSubmitted) {
                        if (optIdx === q.correctIndex) {
                          btnStyle = 'bg-emerald-500/20 border-emerald-500 text-emerald-200 font-bold';
                        } else if (isSelected && optIdx !== q.correctIndex) {
                          btnStyle = 'bg-red-500/20 border-red-500 text-red-200';
                        }
                      } else if (isSelected) {
                        btnStyle = 'bg-emerald-600/30 border-emerald-400 text-white font-semibold';
                      }

                      return (
                        <button
                          key={optIdx}
                          type="button"
                          onClick={() => handleSelectOption(q.id, optIdx)}
                          className={`text-left px-3 py-2 rounded-lg border text-xs transition flex items-center justify-between gap-2 ${btnStyle}`}
                        >
                          <span>{language === 'hi' ? opt.hi : opt.en}</span>
                          {quizSubmitted && optIdx === q.correctIndex && <CheckCircle2 className="w-3.5 h-3.5 text-emerald-400 flex-shrink-0" />}
                          {quizSubmitted && isSelected && optIdx !== q.correctIndex && <XCircle className="w-3.5 h-3.5 text-red-400 flex-shrink-0" />}
                        </button>
                      );
                    })}
                  </div>

                  {quizSubmitted && (
                    <div className={`p-2.5 rounded-lg text-[11px] border ${isCorrect ? 'bg-emerald-950/50 border-emerald-500/30 text-emerald-300' : 'bg-amber-950/40 border-amber-500/30 text-amber-200'}`}>
                      <strong>{language === 'hi' ? 'व्याख्या: ' : 'Explanation: '}</strong>
                      {language === 'hi' ? q.explanationHi : q.explanationEn}
                    </div>
                  )}
                </div>
              );
            })}
          </div>

          {!quizSubmitted ? (
            <button
              onClick={handleSubmitQuiz}
              disabled={Object.keys(selectedAnswers).length < QUIZ_BANK.length}
              className="w-full py-3 rounded-xl bg-gradient-to-r from-emerald-600 to-teal-500 hover:from-emerald-500 hover:to-teal-400 disabled:opacity-40 text-white font-bold text-sm shadow-lg transition flex items-center justify-center gap-2"
            >
              <ShieldCheck className="w-4 h-4" />
              <span>
                {Object.keys(selectedAnswers).length < QUIZ_BANK.length
                  ? `Answer All Questions (${Object.keys(selectedAnswers).length}/${QUIZ_BANK.length})`
                  : language === 'hi'
                    ? 'उत्तर सबमिट करें और स्किल रडार अपडेट करें'
                    : 'Submit Trade Test & Boost Skill Radar'}
              </span>
            </button>
          ) : (
            <div className="p-4 rounded-xl bg-emerald-500/15 border border-emerald-500/40 flex items-center justify-between">
              <div>
                <h4 className="font-extrabold text-emerald-300 text-sm">
                  Result: {currentScore} / {QUIZ_BANK.length} ({Math.round((currentScore / QUIZ_BANK.length) * 100)}%)
                </h4>
                <p className="text-xs text-slate-300 mt-0.5">
                  {currentScore >= 3
                    ? 'Passed! Your assessed Skill Radar & Job Match % have been boosted automatically.'
                    : 'Score at least 3/5 to unlock automatic Skill Radar verification.'}
                </p>
              </div>
              <Award className="w-8 h-8 text-amber-400 flex-shrink-0" />
            </div>
          )}
        </div>

        {/* Right: AI Mock Interview Simulator (5 cols) */}
        <div className="lg:col-span-5 bg-navy-900 border border-navy-700/80 rounded-2xl p-5 shadow-xl space-y-4 flex flex-col justify-between">
          <div className="space-y-4">
            <div className="flex items-center justify-between border-b border-navy-800 pb-3">
              <h3 className="font-bold text-white text-base flex items-center gap-2">
                <Mic className="w-4 h-4 text-purple-400" />
                <span>{language === 'hi' ? 'फैक्ट्री मॉक इंटरव्यू सिम्युलेटर' : 'Factory Mock Interview Coach'}</span>
              </h3>
              <AudioReaderButton text={language === 'hi' ? activePrompt.questionHi : activePrompt.questionEn} />
            </div>

            {/* Company Interview Switcher */}
            <div className="flex flex-wrap gap-1.5">
              {INTERVIEW_PROMPTS.map((p, idx) => (
                <button
                  key={p.id}
                  onClick={() => {
                    setActivePromptIndex(idx);
                    setCandidateReply('');
                    setInterviewFeedback(null);
                  }}
                  className={`px-2.5 py-1.5 rounded-lg text-[11px] font-bold border transition ${
                    activePromptIndex === idx
                      ? 'bg-purple-600 text-white border-purple-400'
                      : 'bg-navy-950 text-slate-400 border-navy-800 hover:text-white'
                  }`}
                >
                  {p.company.split(' ')[0]} · {p.role.split(' ')[0]}
                </button>
              ))}
            </div>

            {/* Prompt Box */}
            <div className="p-4 rounded-xl bg-navy-950 border border-purple-500/30 space-y-2">
              <div className="flex items-center gap-1.5 text-[11px] font-bold text-purple-300">
                <Building className="w-3.5 h-3.5" />
                <span>{activePrompt.company} · {activePrompt.role}</span>
              </div>
              <p className="text-xs sm:text-sm text-white font-medium leading-relaxed">
                "{language === 'hi' ? activePrompt.questionHi : activePrompt.questionEn}"
              </p>
            </div>

            {/* Answer Form */}
            <form onSubmit={handleEvaluateInterview} className="space-y-3">
              <label className="text-xs font-semibold text-slate-300 block">
                {language === 'hi' ? 'अपना तकनीकी उत्तर लिखें (अंग्रेजी या कीवर्ड में):' : 'Write your technical response:'}
              </label>
              <textarea
                rows={4}
                value={candidateReply}
                onChange={e => setCandidateReply(e.target.value)}
                placeholder="e.g., Check tool wear offset on Fanuc controller, measure diameter with micrometer, check clamping & coolant..."
                className="w-full bg-navy-950 border border-navy-700 rounded-xl p-3 text-xs text-white placeholder-slate-500 focus:outline-none focus:border-purple-500"
              />
              <button
                type="submit"
                className="w-full py-2.5 rounded-xl bg-purple-600 hover:bg-purple-500 text-white font-bold text-xs shadow-lg flex items-center justify-center gap-1.5"
              >
                <Sparkles className="w-3.5 h-3.5" />
                <span>{language === 'hi' ? 'AI मूल्यांकन प्राप्त करें' : 'Evaluate My Answer with AI'}</span>
                <Send className="w-3.5 h-3.5" />
              </button>
            </form>

            {interviewFeedback && (
              <div className="p-4 rounded-xl bg-navy-950 border border-emerald-500/40 space-y-2.5">
                <div className="flex items-center justify-between">
                  <span className="text-xs font-bold text-emerald-400">AI Technical Score</span>
                  <span className="px-2 py-0.5 rounded-full text-xs font-black bg-emerald-500/20 text-emerald-300">
                    {interviewFeedback.score} / 100
                  </span>
                </div>
                <p className="text-xs text-slate-200">{interviewFeedback.note}</p>
                {interviewFeedback.matchedKeywords.length > 0 && (
                  <div className="flex flex-wrap gap-1">
                    {interviewFeedback.matchedKeywords.map(kw => (
                      <span key={kw} className="px-2 py-0.5 rounded bg-emerald-950 text-emerald-300 text-[10px] border border-emerald-500/30">
                        ✓ {kw}
                      </span>
                    ))}
                  </div>
                )}
                <div className="pt-2 border-t border-navy-800">
                  <span className="text-[10px] uppercase font-bold text-amber-400 block mb-1">
                    Industry Expert Model Answer:
                  </span>
                  <p className="text-[11px] text-slate-300 leading-relaxed">
                    {language === 'hi' ? activePrompt.modelAnswerHi : activePrompt.modelAnswerEn}
                  </p>
                </div>
              </div>
            )}
          </div>
        </div>
      </div>
    </div>
  );
};
