import React, { createContext, useContext, useState, useEffect } from 'react';
import {
  Language,
  UserRole,
  JobPosting,
  IndustryProject,
  ProjectSubmission,
  VerifiableCertificate,
  ShortageDirective,
  UserSkillAssessment,
  InterviewInvite,
  PlatformNotification,
  QuizAttempt,
  LabSlotBooking
} from '../types';
import {
  GIDA_JOB_POSTINGS,
  GIDA_INDUSTRY_PROJECTS,
  GIDA_SHORTAGE_DIRECTIVES,
  SAMPLE_CERTIFICATES,
  GIDA_BENCHMARK_ROLES
} from '../data/mockData';

interface AppContextType {
  role: UserRole;
  setRole: (role: UserRole) => void;
  language: Language;
  setLanguage: (lang: Language) => void;
  toggleLanguage: () => void;
  audioActive: boolean;
  setAudioActive: (active: boolean) => void;
  speakText: (text: string, langOverride?: 'en' | 'hi') => void;
  stopSpeech: () => void;
  
  // Student Assessment State
  assessment: UserSkillAssessment;
  setSkillScore: (skillId: string, score: number) => void;
  setTargetRole: (roleId: string) => void;
  resetAssessment: () => void;
  
  // Jobs
  jobs: JobPosting[];
  appliedJobIds: string[];
  applyForJob: (jobId: string) => void;
  addJobPosting: (newJob: JobPosting) => void;
  savedJobIds: string[];
  toggleSaveJob: (jobId: string) => void;

  // Roadmap Progress
  roadmapCompletedWeeks: number[];
  toggleRoadmapWeek: (weekNum: number) => void;

  // Lab Slot Bookings
  labBookings: LabSlotBooking[];
  bookLabSlot: (booking: Omit<LabSlotBooking, 'id' | 'ticketCode' | 'bookedAt'>) => LabSlotBooking;

  // Reset LocalStorage Demo State
  resetAllDemoData: () => void;

  // Industry Projects
  projects: IndustryProject[];
  submissions: ProjectSubmission[];
  submitProjectSolution: (submission: Omit<ProjectSubmission, 'id' | 'submittedAt' | 'status'>) => void;
  approveProjectSubmission: (submissionId: string) => void;

  // Verifiable Certificates
  certificates: VerifiableCertificate[];
  issueCertificate: (cert: VerifiableCertificate) => void;
  activeCertificateModal: VerifiableCertificate | null;
  setActiveCertificateModal: (cert: VerifiableCertificate | null) => void;

  // Industry candidate scouting
  shortlistedCandidateIds: string[];
  toggleShortlistCandidate: (candidateId: string) => void;
  selectedCompany: string;
  setSelectedCompany: (company: string) => void;

  // GIDA Authority Directives
  directives: ShortageDirective[];
  approveDirective: (directiveId: string) => void;
  addDirective: (directive: Omit<ShortageDirective, 'id' | 'approvedDate'>) => void;

  // Interviews & Offers
  interviews: InterviewInvite[];
  addInterviewInvite: (invite: Omit<InterviewInvite, 'id'>) => void;
  updateInterviewStatus: (id: string, status: InterviewInvite['status'], offeredSalary?: string) => void;

  // Skill Quiz History
  quizHistory: QuizAttempt[];
  recordQuizAttempt: (attempt: Omit<QuizAttempt, 'id' | 'completedAt'>) => void;

  // Live Platform Notifications
  notifications: PlatformNotification[];
  pushNotification: (notif: Omit<PlatformNotification, 'id' | 'timestamp' | 'read'>) => void;
  markAllNotificationsRead: () => void;
}

const defaultAssessment: UserSkillAssessment = {
  targetRoleId: 'cnc_programmer_operator',
  skillScores: {
    cnc_gcode: 3,
    cnc_vmc_operation: 3,
    cad_solidworks: 2,
    gdt_inspection: 3,
    industrial_safety_ppe: 4
  },
  lastUpdated: new Date().toISOString()
};

const STORAGE_KEY = 'skillbridge_gida_state_v2';

function loadStoredJson<T>(key: string, fallback: T): T {
  try {
    const raw = localStorage.getItem(STORAGE_KEY);
    if (!raw) return fallback;
    const parsed = JSON.parse(raw);
    return parsed && parsed[key] !== undefined ? parsed[key] : fallback;
  } catch {
    return fallback;
  }
}

const AppContext = createContext<AppContextType | undefined>(undefined);

export const AppProvider: React.FC<{ children: React.ReactNode }> = ({ children }) => {
  const [role, setRole] = useState<UserRole>('student');
  const [language, setLanguage] = useState<Language>(() => loadStoredJson('language', 'en'));
  const [audioActive, setAudioActive] = useState<boolean>(false);
  const [assessment, setAssessment] = useState<UserSkillAssessment>(() =>
    loadStoredJson('assessment', defaultAssessment)
  );
  const [jobs, setJobs] = useState<JobPosting[]>(() => loadStoredJson('jobs', GIDA_JOB_POSTINGS));
  const [appliedJobIds, setAppliedJobIds] = useState<string[]>(() =>
    loadStoredJson('appliedJobIds', ['job_gida_101'])
  );
  const [savedJobIds, setSavedJobIds] = useState<string[]>(() =>
    loadStoredJson('savedJobIds', ['job_gida_102'])
  );
  const [roadmapCompletedWeeks, setRoadmapCompletedWeeks] = useState<number[]>(() =>
    loadStoredJson('roadmapCompletedWeeks', [1, 2])
  );
  const [labBookings, setLabBookings] = useState<LabSlotBooking[]>(() =>
    loadStoredJson('labBookings', [
      {
        id: 'lab_init_1',
        institute: 'Govt ITI Chargawan',
        labName: 'Fanuc CNC Milling & Turning Workshop',
        slotDate: '2026-12-21',
        slotTime: '10:00 AM - 01:00 PM',
        studentName: 'Utkarsh Vishwakarma',
        ticketCode: 'ITI-CHG-4821',
        bookedAt: '2026-12-15'
      }
    ])
  );
  const [projects] = useState<IndustryProject[]>(GIDA_INDUSTRY_PROJECTS);
  const [submissions, setSubmissions] = useState<ProjectSubmission[]>(() =>
    loadStoredJson('submissions', [
      {
        id: 'sub_1',
        projectId: 'proj_gida_201',
        studentName: 'Utkarsh Vishwakarma',
        studentCollege: 'Buddha Institute of Technology, Gorakhpur',
        submissionNotes: 'Completed ladder logic for Delta PLC with optical thermal sensor fail-safe and emergency sounder.',
        repoOrDriveUrl: 'https://github.com/skillbridge-gida/slag-interlock',
        submittedAt: '2026-11-20',
        status: 'Approved & Certified',
        certificateHash: 'e7f29a0b12c84de9f34a8109bfbc99c5'
      }
    ])
  );
  const [certificates, setCertificates] = useState<VerifiableCertificate[]>(() =>
    loadStoredJson('certificates', SAMPLE_CERTIFICATES)
  );
  const [activeCertificateModal, setActiveCertificateModal] = useState<VerifiableCertificate | null>(null);
  const [shortlistedCandidateIds, setShortlistedCandidateIds] = useState<string[]>(() =>
    loadStoredJson('shortlistedCandidateIds', ['cand_101'])
  );
  const [selectedCompany, setSelectedCompany] = useState<string>('Gallantt Ispat Limited');
  const [directives, setDirectives] = useState<ShortageDirective[]>(() =>
    loadStoredJson('directives', GIDA_SHORTAGE_DIRECTIVES)
  );
  const [interviews, setInterviews] = useState<InterviewInvite[]>(() =>
    loadStoredJson('interviews', [
      {
        id: 'int_101',
        candidateName: 'Utkarsh Vishwakarma',
        candidateCollege: 'Buddha Institute of Technology, Gorakhpur',
        companyName: 'Gallantt Ispat Limited',
        roleTitle: 'CNC & VMC Programmer-Operator',
        sector: 'Sector 13 Heavy Engineering',
        scheduledDate: '2026-12-20',
        scheduledTime: '11:00 AM',
        mode: 'In-Person at Factory',
        venue: 'Gallantt Ispat Plot 1-4, GIDA Sector 13 Tool Room',
        status: 'Offer Issued',
        offeredSalary: '₹22,500 / mo + ₹1,000 CMAPS DBT',
        cmapsBonus: true
      },
      {
        id: 'int_102',
        candidateName: 'Pooja Tiwari',
        candidateCollege: 'Govt ITI Sahjanwa',
        companyName: 'Purvanchal Polymers Pvt Ltd',
        roleTitle: 'Plastic Injection Mold Technician',
        sector: 'Sector 27 Plastic Park',
        scheduledDate: '2026-12-22',
        scheduledTime: '02:30 PM',
        mode: 'Govt ITI Drive',
        venue: 'Govt ITI Sahjanwa Placement Cell',
        status: 'Scheduled',
        cmapsBonus: true
      }
    ])
  );
  const [quizHistory, setQuizHistory] = useState<QuizAttempt[]>(() =>
    loadStoredJson('quizHistory', [
      {
        id: 'quiz_init_1',
        tradeCategory: 'CNC & Industrial Safety',
        score: 4,
        totalQuestions: 5,
        percentage: 80,
        completedAt: '2026-12-10',
        skillsBoosted: ['cnc_gcode', 'industrial_safety_ppe']
      }
    ])
  );
  const [notifications, setNotifications] = useState<PlatformNotification[]>(() =>
    loadStoredJson('notifications', [
      {
        id: 'notif_1',
        titleEn: 'Provisional Apprenticeship Offer Issued',
        titleHi: 'अनंतिम शिक्षुता ऑफर जारी',
        detailEn: 'Gallantt Ispat Limited issued an offer for CNC & VMC Operator (₹22,500 + CMAPS).',
        detailHi: 'गैलेंट इस्पात लिमिटेड ने सीएनसी ऑपरेटर के लिए ऑफर जारी किया।',
        category: 'interview',
        timestamp: 'Just now',
        read: false
      },
      {
        id: 'notif_2',
        titleEn: 'Verifiable Certificate Minted',
        titleHi: 'सत्यापन योग्य प्रमाण पत्र जारी',
        detailEn: 'Slag Conveyor Sensor Interlocking project certified with SHA-256 hash.',
        detailHi: 'स्लैग कन्वेयर सेंसर प्रोजेक्ट को SHA-256 हैश के साथ प्रमाणित किया गया।',
        category: 'certificate',
        timestamp: '2h ago',
        read: false
      }
    ])
  );

  // Sync state changes to localStorage automatically
  useEffect(() => {
    try {
      const payload = {
        language,
        assessment,
        jobs,
        appliedJobIds,
        savedJobIds,
        roadmapCompletedWeeks,
        labBookings,
        submissions,
        certificates,
        shortlistedCandidateIds,
        directives,
        interviews,
        quizHistory,
        notifications
      };
      localStorage.setItem(STORAGE_KEY, JSON.stringify(payload));
    } catch {
      // Ignore quota errors in constrained environments
    }
  }, [
    language,
    assessment,
    jobs,
    appliedJobIds,
    savedJobIds,
    roadmapCompletedWeeks,
    labBookings,
    submissions,
    certificates,
    shortlistedCandidateIds,
    directives,
    interviews,
    quizHistory,
    notifications
  ]);

  const toggleLanguage = () => {
    setLanguage(prev => (prev === 'en' ? 'hi' : 'en'));
  };

  const speakText = (text: string, langOverride?: 'en' | 'hi') => {
    if (!('speechSynthesis' in window)) return;
    window.speechSynthesis.cancel();
    if (!text.trim()) return;

    const utterance = new SpeechSynthesisUtterance(text);
    const targetLang = langOverride || language;
    utterance.lang = targetLang === 'hi' ? 'hi-IN' : 'en-IN';
    utterance.rate = 0.95;
    window.speechSynthesis.speak(utterance);
    setAudioActive(true);
    utterance.onend = () => setAudioActive(false);
    utterance.onerror = () => setAudioActive(false);
  };

  const stopSpeech = () => {
    if ('speechSynthesis' in window) {
      window.speechSynthesis.cancel();
    }
    setAudioActive(false);
  };

  const setSkillScore = (skillId: string, score: number) => {
    // Prevent Prototype Pollution
    if (skillId === '__proto__' || skillId === 'constructor' || skillId === 'prototype') return;

    setAssessment(prev => ({
      ...prev,
      skillScores: {
        ...prev.skillScores,
        [skillId]: Math.max(1, Math.min(5, score))
      },
      lastUpdated: new Date().toISOString()
    }));
  };

  const setTargetRole = (roleId: string) => {
    const roleDef = GIDA_BENCHMARK_ROLES.find(r => r.id === roleId);
    if (!roleDef) return;

    // Prefill required skills with initial levels if not present
    const newScores = { ...assessment.skillScores };
    roleDef.requiredSkills.forEach(req => {
      if (newScores[req.skillId] === undefined) {
        newScores[req.skillId] = 2; // initial baseline
      }
    });

    setAssessment({
      targetRoleId: roleId,
      skillScores: newScores,
      lastUpdated: new Date().toISOString()
    });
  };

  const resetAssessment = () => {
    setAssessment(defaultAssessment);
  };

  const applyForJob = (jobId: string) => {
    if (!appliedJobIds.includes(jobId)) {
      setAppliedJobIds(prev => [...prev, jobId]);
    }
  };

  const addJobPosting = (newJob: JobPosting) => {
    setJobs(prev => [newJob, ...prev]);
  };

  const submitProjectSolution = (sub: Omit<ProjectSubmission, 'id' | 'submittedAt' | 'status'>) => {
    const newSub: ProjectSubmission = {
      ...sub,
      id: `sub_${Date.now()}`,
      submittedAt: new Date().toISOString().split('T')[0],
      status: 'Pending Review'
    };
    setSubmissions(prev => [newSub, ...prev]);
  };

  const approveProjectSubmission = (submissionId: string) => {
    const sub = submissions.find(s => s.id === submissionId);
    if (!sub) return;

    const hash = 'hash_' + Math.random().toString(36).substring(2, 12) + Date.now().toString(36);
    const proj = projects.find(p => p.id === sub.projectId);

    const newCert: VerifiableCertificate = {
      certificateId: `GIDA-2026-CERT-${Math.floor(100000 + Math.random() * 900000)}`,
      verificationHash: hash,
      recipientName: sub.studentName,
      recipientCollege: sub.studentCollege,
      trade: proj?.sector || 'Industrial Technology',
      projectOrRoleTitle: proj?.titleEn || 'GIDA Industry Problem Statement',
      issuingCompany: proj?.companyName ? `${proj.companyName} & GIDA Authority` : 'GIDA Gorakhpur',
      issueDate: new Date().toISOString().split('T')[0],
      signatoryAuthority: 'Chief Executive Officer, GIDA & Project Review Board',
      skillsVerified: [
        'Hands-on Factory Problem Resolution',
        'Industrial Safety Protocols',
        'Technical Documentation & Bench Testing'
      ],
      grade: 'Distinction',
      isValid: true
    };

    setCertificates(prev => [newCert, ...prev]);
    setSubmissions(prev =>
      prev.map(s =>
        s.id === submissionId
          ? { ...s, status: 'Approved & Certified', certificateHash: hash }
          : s
      )
    );
    setActiveCertificateModal(newCert);
  };

  const issueCertificate = (cert: VerifiableCertificate) => {
    setCertificates(prev => [cert, ...prev]);
    setActiveCertificateModal(cert);
  };

  const toggleShortlistCandidate = (candidateId: string) => {
    setShortlistedCandidateIds(prev =>
      prev.includes(candidateId)
        ? prev.filter(id => id !== candidateId)
        : [...prev, candidateId]
    );
  };

  const approveDirective = (directiveId: string) => {
    setDirectives(prev =>
      prev.map(d =>
        d.id === directiveId
          ? { ...d, status: 'Active Directive', approvedDate: new Date().toISOString().split('T')[0] }
          : d
      )
    );
  };

  const pushNotification = (notif: Omit<PlatformNotification, 'id' | 'timestamp' | 'read'>) => {
    const newNotif: PlatformNotification = {
      ...notif,
      id: `notif_${Date.now()}`,
      timestamp: 'Just now',
      read: false
    };
    setNotifications(prev => [newNotif, ...prev]);
  };

  const markAllNotificationsRead = () => {
    setNotifications(prev => prev.map(n => ({ ...n, read: true })));
  };

  const addDirective = (directive: Omit<ShortageDirective, 'id' | 'approvedDate'>) => {
    const newDir: ShortageDirective = {
      ...directive,
      id: `dir_${Date.now()}`,
      approvedDate: new Date().toISOString().split('T')[0]
    };
    setDirectives(prev => [newDir, ...prev]);
    pushNotification({
      titleEn: `Policy Directive Issued: ${directive.trade}`,
      titleHi: `नीति निर्देश जारी: ${directive.trade}`,
      detailEn: `${directive.targetSeats} training seats allocated at ${directive.targetInstitute}.`,
      detailHi: `${directive.targetInstitute} में ${directive.targetSeats} प्रशिक्षण सीटें आवंटित।`,
      category: 'directive'
    });
  };

  const addInterviewInvite = (invite: Omit<InterviewInvite, 'id'>) => {
    const newInv: InterviewInvite = {
      ...invite,
      id: `int_${Date.now()}`
    };
    setInterviews(prev => [newInv, ...prev]);
    pushNotification({
      titleEn: `Interview Scheduled by ${invite.companyName}`,
      titleHi: `${invite.companyName} द्वारा साक्षात्कार निर्धारित`,
      detailEn: `${invite.candidateName} invited for ${invite.roleTitle} on ${invite.scheduledDate} (${invite.scheduledTime}).`,
      detailHi: `${invite.candidateName} को ${invite.roleTitle} हेतु ${invite.scheduledDate} को आमंत्रित किया गया।`,
      category: 'interview'
    });
  };

  const updateInterviewStatus = (id: string, status: InterviewInvite['status'], offeredSalary?: string) => {
    setInterviews(prev =>
      prev.map(inv =>
        inv.id === id
          ? { ...inv, status, ...(offeredSalary ? { offeredSalary } : {}) }
          : inv
      )
    );
    const target = interviews.find(i => i.id === id);
    if (target) {
      pushNotification({
        titleEn: `Interview / Offer Update: ${status}`,
        titleHi: `साक्षात्कार / ऑफर अपडेट: ${status}`,
        detailEn: `${target.candidateName} · ${target.roleTitle} at ${target.companyName}`,
        detailHi: `${target.candidateName} · ${target.companyName}`,
        category: 'interview'
      });
    }
  };

  const recordQuizAttempt = (attempt: Omit<QuizAttempt, 'id' | 'completedAt'>) => {
    const newAttempt: QuizAttempt = {
      ...attempt,
      id: `quiz_${Date.now()}`,
      completedAt: new Date().toISOString().split('T')[0]
    };
    setQuizHistory(prev => [newAttempt, ...prev]);
    if (attempt.percentage >= 60) {
      attempt.skillsBoosted.forEach(skillId => {
        const current = assessment.skillScores[skillId] || 2;
        if (current < 5) {
          setSkillScore(skillId, Math.min(5, current + 1));
        }
      });
    }
    pushNotification({
      titleEn: `Skill Verification Quiz Passed (${attempt.percentage}%)`,
      titleHi: `कौशल सत्यापन परीक्षण पूर्ण (${attempt.percentage}%)`,
      detailEn: `Verified proficiency in ${attempt.tradeCategory}. Skill Radar updated automatically.`,
      detailHi: `${attempt.tradeCategory} में कौशल सत्यापित और स्कोर अपडेट किया गया।`,
      category: 'quiz'
    });
  };

  const toggleSaveJob = (jobId: string) => {
    setSavedJobIds(prev =>
      prev.includes(jobId) ? prev.filter(id => id !== jobId) : [...prev, jobId]
    );
  };

  const toggleRoadmapWeek = (weekNum: number) => {
    setRoadmapCompletedWeeks(prev =>
      prev.includes(weekNum) ? prev.filter(w => w !== weekNum) : [...prev, weekNum]
    );
  };

  const bookLabSlot = (booking: Omit<LabSlotBooking, 'id' | 'ticketCode' | 'bookedAt'>): LabSlotBooking => {
    const prefix = booking.institute.includes('Chargawan')
      ? 'CHG'
      : booking.institute.includes('Sahjanwa')
        ? 'SHJ'
        : 'GKP';
    const newBooking: LabSlotBooking = {
      ...booking,
      id: `lab_${Date.now()}`,
      ticketCode: `ITI-${prefix}-${Math.floor(1000 + Math.random() * 9000)}`,
      bookedAt: new Date().toISOString().split('T')[0]
    };
    setLabBookings(prev => [newBooking, ...prev]);
    pushNotification({
      titleEn: `ITI Workshop Slot Booked (${newBooking.ticketCode})`,
      titleHi: `आईटीआई लैब स्लॉट बुक (${newBooking.ticketCode})`,
      detailEn: `${booking.labName} at ${booking.institute} on ${booking.slotDate} (${booking.slotTime}).`,
      detailHi: `${booking.institute} में ${booking.slotDate} को लैब स्लॉट बुक हुआ।`,
      category: 'job'
    });
    return newBooking;
  };

  const resetAllDemoData = () => {
    try {
      localStorage.removeItem(STORAGE_KEY);
    } catch {
      // ignore
    }
    setAssessment(defaultAssessment);
    setJobs(GIDA_JOB_POSTINGS);
    setAppliedJobIds(['job_gida_101']);
    setSavedJobIds(['job_gida_102']);
    setRoadmapCompletedWeeks([1, 2]);
    setDirectives(GIDA_SHORTAGE_DIRECTIVES);
    setShortlistedCandidateIds(['cand_101']);
    setCertificates(SAMPLE_CERTIFICATES);
  };

  return (
    <AppContext.Provider
      value={{
        role,
        setRole,
        language,
        setLanguage,
        toggleLanguage,
        audioActive,
        setAudioActive,
        speakText,
        stopSpeech,
        assessment,
        setSkillScore,
        setTargetRole,
        resetAssessment,
        jobs,
        appliedJobIds,
        applyForJob,
        addJobPosting,
        savedJobIds,
        toggleSaveJob,
        roadmapCompletedWeeks,
        toggleRoadmapWeek,
        labBookings,
        bookLabSlot,
        resetAllDemoData,
        projects,
        submissions,
        submitProjectSolution,
        approveProjectSubmission,
        certificates,
        issueCertificate,
        activeCertificateModal,
        setActiveCertificateModal,
        shortlistedCandidateIds,
        toggleShortlistCandidate,
        selectedCompany,
        setSelectedCompany,
        directives,
        approveDirective,
        addDirective,
        interviews,
        addInterviewInvite,
        updateInterviewStatus,
        quizHistory,
        recordQuizAttempt,
        notifications,
        pushNotification,
        markAllNotificationsRead
      }}
    >
      {children}
    </AppContext.Provider>
  );
};

export const useApp = () => {
  const context = useContext(AppContext);
  if (!context) {
    throw new Error('useApp must be used within an AppProvider');
  }
  return context;
};
