import type { Language, TopicId } from '../types/exam';

export const TOPIC_LABELS: Record<Language, Record<TopicId, string>> = {
  en: {
    all: 'All topics',
    dbms: 'Database Systems',
    networking: 'Networks & Security',
    os: 'Operating Systems',
    algorithms: 'Algorithms',
    programming: 'Web & Programming',
    se: 'Software Eng. & OOP',
    ds: 'Data Structures & Algo.',
    security: 'Cybersecurity',
    automata: 'Automata & Compilers',
    ai: 'Artificial Intelligence',
    architecture: 'Computer Architecture',
  },
  am: {
    all: 'ሁሉም ርዕሶች',
    dbms: 'የዳታቤዝ ሲስተሞች',
    networking: 'ኔትወርኪንግና ደህንነት',
    os: 'ኦፕሬቲንግ ሲስተሞች',
    algorithms: 'አልጎሪዝሞች',
    programming: 'ዌብ እና ፕሮግራሚንግ',
    se: 'ሶፍትዌር ምህንድስና & OOP',
    ds: 'ዳታ መዋቅሮች & አልጎሪዝም',
    security: 'ሳይበር ደህንነት',
    automata: 'አውቶማታና ኮምፓይለር',
    ai: 'አርቴፊሻል ኢንተለጀንስ',
    architecture: 'ኮምፒውተር አርክቴክቸር',
  },
};

export interface UIStrings {
  appName: string;
  navSetup: string;
  navExam: string;
  navHistory: string;
  startExam: string;
  resumeExam: string;
  eyebrow: string;
  heroTitle: string;
  heroBody: string;
  statQuestions: string;
  statMinutes: string;
  statTopics: string;
  statMinUnit: string;
  setupHeading: string;
  setupSub: string;
  modeLabel: string;
  modeTimed: string;
  modeTimedDesc: string;
  modePractice: string;
  modePracticeDesc: string;
  topicLabel: string;
  questionsCount: (count: number) => string;
  shuffleLabel: string;
  savedSessionTitle: string;
  savedSessionBody: (answered: number, total: number) => string;
  discardSaved: string;
  historyTitle: string;
  historyEmpty: string;
  historyClear: string;
  questionLabel: (current: number, total: number) => string;
  previous: string;
  next: string;
  submit: string;
  flag: string;
  flagged: string;
  clearAnswer: string;
  navigatorTitle: string;
  legendAnswered: string;
  legendFlagged: string;
  legendUnanswered: string;
  answeredOf: (answered: number, total: number) => string;
  pauseTimer: string;
  resumeTimer: string;
  pausedBanner: string;
  practiceNote: string;
  timedNote: string;
  shortcutHint: string;
  confirmTitle: string;
  confirmBody: (answered: number, total: number, flagged: number) => string;
  confirmCancel: string;
  confirmSubmit: string;
  completeTitle: string;
  timeUpTitle: string;
  passedLabel: string;
  needsReviewLabel: string;
  resultGood: string;
  resultTry: string;
  timeUpMsg: string;
  scoreFraction: (correct: number, total: number) => string;
  scoreLabel: string;
  timeUsed: string;
  tryAgain: string;
  newSetup: string;
  breakdownTitle: string;
  reviewTitle: string;
  filterAll: string;
  filterIncorrect: string;
  filterCorrect: string;
  filterUnanswered: string;
  reviewEmpty: string;
  correctLabel: string;
  incorrectLabel: string;
  unansweredLabel: string;
  yourAnswer: string;
  correctAnswer: string;
  notAnswered: string;
  explanation: string;
  demoNote: string;
  footerNote: string;
  backToSetup: string;
  questionJumpAria: (num: number, state: string) => string;
  languageAria: string;
  navPrimaryAria: string;
  examOverviewAria: string;
  adminButton: string;
  logoutButton: string;
  authEyebrow: string;
  authTitle: string;
  authSubtitle: string;
  authPrototypeNote: string;
  authTabLogin: string;
  authTabRegister: string;
  fieldSchoolCode: string;
  fieldSchoolCodeHint: string;
  fieldStudentName: string;
  fieldStudentId: string;
  fieldStudentIdHint: string;
  fieldIdentifier: string;
  fieldEmail: string;
  fieldPassword: string;
  fieldCreatePassword: string;
  authPasswordNote: string;
  authSubmitLogin: string;
  authSubmitRegister: string;
  authWorking: string;
  errSchoolCode: string;
  errStudentName: string;
  errStudentId: string;
  errEmail: string;
  errPassword: string;
  errDuplicateId: string;
  errDuplicateEmail: string;
  errAccountNotFound: string;
  errInvalidCredentials: string;
  signedInAs: string;
  myAttemptsStat: string;
  bestScoreStat: string;
  averageScoreStat: string;
  historyColDate: string;
  historyColMode: string;
  historyColTopic: string;
  historyColScore: string;
  historyColTime: string;
  historyColStatus: string;
  historyToggleBreakdown: string;
  historyHideBreakdown: string;
  adminTitle: string;
  adminSubtitle: string;
  adminBackToSite: string;
  adminStudentsStat: string;
  adminPrimarySchoolStat: string;
  adminResultsStat: string;
  adminTableHeading: string;
  adminTableNote: string;
  adminSearchPlaceholder: string;
  adminColName: string;
  adminColId: string;
  adminColSchool: string;
  adminColEmail: string;
  adminColAttempts: string;
  adminColBest: string;
  adminColRegistered: string;
  adminEmptyStudents: string;
  adminRecentResultsHeading: string;
  adminEmptyResults: string;
  adminExportCsv: string;
  adminExportJson: string;
  adminLock: string;
  adminSecurityNote: string;
  adminDialogSetupTitle: string;
  adminDialogUnlockTitle: string;
  adminDialogSetupDesc: string;
  adminDialogUnlockDesc: string;
  adminDialogPassphraseLabel: string;
  adminDialogCancel: string;
  adminDialogCreate: string;
  adminDialogUnlock: string;
  adminDialogErrShort: string;
  adminDialogErrWrong: string;
  authCloudSubtitle: string;
  authGoogleButton: string;
  authCloudNote: string;
  authCompleteProfileEyebrow: string;
  authCompleteProfileTitle: string;
  ownerDetectedNote: string;
  ownerOpenDashboard: string;
  showSchoolCodeAria: string;
  hideSchoolCodeAria: string;
  useDifferentAccount: string;
  errGenericCloud: string;
  errGoogleSignIn: string;
  errGoogleCancelled: string;
  errGooglePopupBlocked: string;
  errGoogleUnauthorizedDomain: string;
  loadingSession: string;
  adminCloudSubtitle: string;
  adminCloudTableNote: string;
  adminRefresh: string;
  adminLoadError: string;
  adminTimedExamsStat: string;
  adminStudySessionsStat: string;
  adminColStudy: string;
  adminColLastActive: string;
  adminEmptyStudentsCloud: string;
  adminDeleteAttempt: string;
  modeTimedShort: string;
  modePracticeShort: string;
}

export const UI: Record<Language, UIStrings> = {
  en: {
    appName: 'CS Exit Prep',
    navSetup: 'Exam Setup',
    navExam: 'Mock Exam',
    navHistory: 'Recent Attempts',
    startExam: 'Start exam',
    resumeExam: 'Resume exam',
    eyebrow: 'Computer Science Exit Exam Practice',
    heroTitle: 'Prepare smarter. Walk in confident.',
    heroBody:
      'Practice core Computer Science subjects with a timed mock exam or instant-feedback study mode, flag tricky items for review, and check your weak topics.',
    statQuestions: 'Practice questions',
    statMinutes: 'Per question (1Q = 3 min)',
    statTopics: 'Core CS topics',
    statMinUnit: 'min',
    setupHeading: 'Configure your session',
    setupSub: 'Choose a study mode and subject scope before the timer starts.',
    modeLabel: 'Study mode',
    modeTimed: 'Timed mock exam',
    modeTimedDesc: 'Simulates exam pacing. Explanations appear after you submit.',
    modePractice: 'Practice mode',
    modePracticeDesc: 'No countdown pressure. Reveals feedback right after you answer.',
    topicLabel: 'Subject focus',
    questionsCount: (n) => `${n} ${n === 1 ? 'question' : 'questions'}`,
    shuffleLabel: 'Shuffle question order',
    savedSessionTitle: 'Unfinished exam saved',
    savedSessionBody: (a, t) => `You answered ${a} of ${t} questions in your previous session.`,
    discardSaved: 'Discard',
    historyTitle: 'Recent attempts',
    historyEmpty: 'No completed attempts yet. Finish a mock exam or practice set to track progress here.',
    historyClear: 'Clear history',
    questionLabel: (c, t) => `Question ${c} of ${t}`,
    previous: 'Previous',
    next: 'Next question',
    submit: 'Submit exam',
    flag: 'Flag',
    flagged: 'Flagged',
    clearAnswer: 'Clear choice',
    navigatorTitle: 'Question navigator',
    legendAnswered: 'Answered',
    legendFlagged: 'Flagged',
    legendUnanswered: 'Unanswered',
    answeredOf: (a, t) => `${a} of ${t} answered`,
    pauseTimer: 'Pause',
    resumeTimer: 'Resume',
    pausedBanner: 'Timer paused. Click Resume when you are ready to continue.',
    practiceNote: 'Instant feedback is active. Select an answer to view the explanation.',
    timedNote: 'Select one answer per question. Explanations unlock once you submit.',
    shortcutHint: 'Keys: A–D answer · ←/→ navigate · F flag',
    confirmTitle: 'Submit your exam?',
    confirmBody: (a, t, f) => {
      const unanswered = t - a;
      const parts = [`You have answered ${a} of ${t} questions.`];
      if (unanswered > 0) parts.push(`${unanswered} unanswered.`);
      if (f > 0) parts.push(`${f} flagged for review.`);
      return parts.join(' ');
    },
    confirmCancel: 'Keep reviewing',
    confirmSubmit: 'Submit now',
    completeTitle: 'Exam complete',
    timeUpTitle: 'Time is up',
    passedLabel: 'Passing score (70%+)',
    needsReviewLabel: 'Needs more review',
    resultGood: 'Solid performance. Review any missed questions below to lock in the concepts.',
    resultTry: 'Keep practicing. Use the topic breakdown below to focus your next session.',
    timeUpMsg: 'The timer reached zero and your saved answers were submitted automatically.',
    scoreFraction: (c, t) => `${c} / ${t} correct`,
    scoreLabel: 'Your score',
    timeUsed: 'Time spent:',
    tryAgain: 'Try again',
    newSetup: 'Change settings',
    breakdownTitle: 'Score by topic',
    reviewTitle: 'Answer review',
    filterAll: 'All',
    filterIncorrect: 'Incorrect',
    filterCorrect: 'Correct',
    filterUnanswered: 'Unanswered',
    reviewEmpty: 'No questions match this filter.',
    correctLabel: 'Correct',
    incorrectLabel: 'Incorrect',
    unansweredLabel: 'Unanswered',
    yourAnswer: 'Your answer:',
    correctAnswer: 'Correct answer:',
    notAnswered: 'Not answered',
    explanation: 'Explanation:',
    demoNote: 'Sample practice questions for exam preparation — always verify with your course syllabus.',
    footerNote: 'CS Exit Prep · Bilingual English & Amharic practice platform synced with Firebase.',
    backToSetup: 'Exit to setup',
    questionJumpAria: (n, state) => `Question ${n}, ${state}`,
    languageAria: 'Choose language',
    navPrimaryAria: 'Primary navigation',
    examOverviewAria: 'Exam overview',
    adminButton: 'Admin',
    logoutButton: 'Log out',
    authEyebrow: 'Student access',
    authTitle: 'Welcome to CS Exit Prep',
    authSubtitle:
      'Sign in or register using your school code and student ID (e.g. 0083/23) to save your exam scores locally.',
    authPrototypeNote:
      'Local mini-database notice: Accounts and exam results are saved only inside this browser. Do not use a real or reused password.',
    authTabLogin: 'Log in',
    authTabRegister: 'Register',
    fieldSchoolCode: 'School code',
    fieldSchoolCodeHint: 'Enter the code provided by your school',
    fieldStudentName: 'Full name (First & Last name)',
    fieldStudentId: 'Student ID (numbers & characters)',
    fieldStudentIdHint: 'Must mix numbers and characters (e.g. 0083/23 or CS/0083/23)',
    fieldIdentifier: 'Student ID or Email',
    fieldEmail: 'Email',
    fieldPassword: 'Password',
    fieldCreatePassword: 'Create password (8+ characters)',
    authPasswordNote:
      'Your password is stored locally as a salted SHA-256 hash — never as plain text or shown in the Admin dashboard.',
    authSubmitLogin: 'Log in',
    authSubmitRegister: 'Create student account',
    authWorking: 'Please wait...',
    errSchoolCode: 'Invalid school code. Access is restricted to authorized students.',
    errStudentName: 'Enter both your first name and last name (letters only).',
    errStudentId: 'Student ID must combine numbers and characters — not numbers only or letters only (e.g. 0083/23).',
    errEmail: 'Enter a valid email address.',
    errPassword: 'Password must be at least 8 characters.',
    errDuplicateId: 'This student ID is already registered.',
    errDuplicateEmail: 'This email is already registered.',
    errAccountNotFound: 'No student found with that school code and ID or email.',
    errInvalidCredentials: 'Incorrect password. Please try again.',
    signedInAs: 'Signed in as',
    myAttemptsStat: 'Saved attempts',
    bestScoreStat: 'Best score',
    averageScoreStat: 'Average score',
    historyColDate: 'Date',
    historyColMode: 'Mode',
    historyColTopic: 'Topic',
    historyColScore: 'Score',
    historyColTime: 'Time',
    historyColStatus: 'Status',
    historyToggleBreakdown: 'Topics',
    historyHideBreakdown: 'Hide',
    adminTitle: 'Admin Dashboard',
    adminSubtitle: 'Local mini-database records stored on this browser.',
    adminBackToSite: 'Back to exams',
    adminStudentsStat: 'Registered students',
    adminPrimarySchoolStat: 'Authorized schools',
    adminResultsStat: 'Saved exam results',
    adminTableHeading: 'Student registrations',
    adminTableNote:
      'Passcodes and password hashes are never displayed. Click export to back up records.',
    adminSearchPlaceholder: 'Search name, ID (0083/23), or email',
    adminColName: 'Name',
    adminColId: 'Student ID',
    adminColSchool: 'School code',
    adminColEmail: 'Email',
    adminColAttempts: 'Attempts',
    adminColBest: 'Best',
    adminColRegistered: 'Registered',
    adminEmptyStudents: 'No matching students found in local storage.',
    adminRecentResultsHeading: 'Recent student results',
    adminEmptyResults: 'No exam results recorded yet.',
    adminExportCsv: 'Export CSV',
    adminExportJson: 'Export JSON backup',
    adminLock: 'Lock admin & log out',
    adminSecurityNote:
      'Storage limitation: This mini-database runs strictly in this browser. Anyone with access to this device can inspect or clear browser storage.',
    adminDialogSetupTitle: 'Set up local admin passphrase',
    adminDialogUnlockTitle: 'Unlock admin dashboard',
    adminDialogSetupDesc:
      'Create a passphrase (8+ characters) to guard the local demo admin view on this browser.',
    adminDialogUnlockDesc:
      'Enter the local admin passphrase to inspect registered students and results.',
    adminDialogPassphraseLabel: 'Admin passphrase',
    adminDialogCancel: 'Cancel',
    adminDialogCreate: 'Create & open',
    adminDialogUnlock: 'Unlock',
    adminDialogErrShort: 'Use at least 8 characters.',
    adminDialogErrWrong: 'Incorrect admin passphrase.',
    authCloudSubtitle:
      'Sign in with Google and enter your school code and student ID (e.g. 0083/23) so your scores sync safely.',
    authGoogleButton: 'Continue with Google',
    authCloudNote:
      'Your exam scores and study activity are saved securely to the cloud so you can review them on any device.',
    authCompleteProfileEyebrow: 'One-time setup',
    authCompleteProfileTitle: 'Verify your student profile',
    ownerDetectedNote: 'Owner account detected.',
    ownerOpenDashboard: 'Open Owner Dashboard',
    showSchoolCodeAria: 'Show school code',
    hideSchoolCodeAria: 'Hide school code',
    useDifferentAccount: 'Use a different Google account',
    errGenericCloud: 'Could not save your profile right now. Please try again.',
    errGoogleSignIn: 'Google sign-in failed. Please try again.',
    errGoogleCancelled: 'Sign-in was cancelled. Click Continue with Google and allow access to enter.',
    errGooglePopupBlocked: 'Your browser blocked the sign-in popup. Please allow popups for this site and try again.',
    errGoogleUnauthorizedDomain: 'This domain is not authorized for sign-in yet. Add it under Firebase Authorized domains.',
    loadingSession: 'Loading your account...',
    adminCloudSubtitle:
      'Live student records, exam results, and study activity across all devices.',
    adminCloudTableNote:
      'School codes are masked. Search by student ID, name, or email, or export a backup.',
    adminRefresh: 'Refresh',
    adminLoadError: 'Could not load records right now. Please check your connection and retry.',
    adminTimedExamsStat: 'Timed exams completed',
    adminStudySessionsStat: 'Study sessions completed',
    adminColStudy: 'Study',
    adminColLastActive: 'Last activity',
    adminEmptyStudentsCloud: 'No matching students registered yet.',
    adminDeleteAttempt: 'Delete attempt',
    modeTimedShort: 'Exam',
    modePracticeShort: 'Study',
  },
  am: {
    appName: 'CS Exit Prep',
    navSetup: 'ማስተካከያ',
    navExam: 'የሙከራ ፈተና',
    navHistory: 'የቅርብ ጊዜ ውጤቶች',
    startExam: 'ፈተናውን ጀምር',
    resumeExam: 'ፈተናውን ቀጥል',
    eyebrow: 'የኮምፒውተር ሳይንስ መውጫ ፈተና ልምምድ',
    heroTitle: 'በብልሃት ተዘጋጁ። በራስ መተማመን ይፈተኑ።',
    heroBody:
      'የኮምፒውተር ሳይንስ ዋና ዋና ርዕሶችን በጊዜ ገደብ ወይም በቀጥታ ማብራሪያ ይለማመዱ፤ አስቸጋሪ ጥያቄዎችን ምልክት አድርገው ይመለሱ እና ደካማ ርዕሶችዎን ይለዩ።',
    statQuestions: 'የልምምድ ጥያቄዎች',
    statMinutes: 'ለ1 ጥያቄ (1 ጥያቄ = 3 ደቂቃ)',
    statTopics: 'ዋና የCS ርዕሶች',
    statMinUnit: 'ደቂቃ',
    setupHeading: 'የልምምድ ክፍለ ጊዜዎን ያዘጋጁ',
    setupSub: 'ጊዜ ቆጣሪው ከመጀመሩ በፊት የጥናት ሁኔታና ርዕስ ይምረጡ።',
    modeLabel: 'የጥናት ሁኔታ',
    modeTimed: 'በጊዜ ገደብ ፈተና',
    modeTimedDesc: 'የእውነተኛ ፈተናን ጊዜ ይመስላል። ማብራሪያዎች ከጨረሱ በኋላ ይታያሉ።',
    modePractice: 'የልምምድ ሁኔታ',
    modePracticeDesc: 'ያለ ጊዜ ጭንቀት ይለማመዱ። መልስ እንደመረጡ ማብራሪያውን ወዲያው ያሳያል።',
    topicLabel: 'የርዕስ ምርጫ',
    questionsCount: (n) => `${n} ጥያቄዎች`,
    shuffleLabel: 'የጥያቄዎችን ቅደም ተከተል ቀላቅል',
    savedSessionTitle: 'ያልተጠናቀቀ ፈተና ተቀምጧል',
    savedSessionBody: (a, t) => `ባለፈው ክፍለ ጊዜ ከ${t} ጥያቄዎች ውስጥ ${a}ቱን መልሰዋል።`,
    discardSaved: 'አስወግድ',
    historyTitle: 'የቅርብ ጊዜ ውጤቶች',
    historyEmpty: 'እስካሁን የተጠናቀቀ ፈተና የለም። እድገትዎን እዚህ ለመከታተል አንድ ፈተና ያጠናቅቁ።',
    historyClear: 'ታሪክ አጽዳ',
    questionLabel: (c, t) => `ጥያቄ ${c} ከ ${t}`,
    previous: 'ቀዳሚ',
    next: 'ቀጣይ ጥያቄ',
    submit: 'ፈተናውን አስገባ',
    flag: 'ምልክት አድርግ',
    flagged: 'ምልክት ተደርጓል',
    clearAnswer: 'ምርጫ አንሳ',
    navigatorTitle: 'የጥያቄ መምረጫ',
    legendAnswered: 'የተመለሰ',
    legendFlagged: 'ምልክት የተደረገ',
    legendUnanswered: 'ያልተመለሰ',
    answeredOf: (a, t) => `ከ${t} ውስጥ ${a} ተመልሷል`,
    pauseTimer: 'አቁም',
    resumeTimer: 'ቀጥል',
    pausedBanner: 'ጊዜ ቆጣሪው ቆሟል። ለመቀጠል «ቀጥል» የሚለውን ይጫኑ።',
    practiceNote: 'ቀጥታ ግብረመልስ በርቷል። ማብራሪያውን ለማየት አንድ መልስ ይምረጡ።',
    timedNote: 'ለእያንዳንዱ ጥያቄ አንድ መልስ ይምረጡ። ማብራሪያዎች ፈተናውን ሲያስገቡ ይከፈታሉ።',
    shortcutHint: 'ቁልፎች: A–D መልስ · ←/→ ቀያይር · F ምልክት',
    confirmTitle: 'ፈተናውን ማስገባት ይፈልጋሉ?',
    confirmBody: (a, t, f) => {
      const unanswered = t - a;
      const parts = [`ከ${t} ጥያቄዎች ውስጥ ${a}ቱን መልሰዋል።`];
      if (unanswered > 0) parts.push(`${unanswered} ያልተመለሱ ጥያቄዎች አሉ።`);
      if (f > 0) parts.push(`${f} ለግምገማ ምልክት የተደረጉ አሉ።`);
      return parts.join(' ');
    },
    confirmCancel: 'መገምገም ቀጥል',
    confirmSubmit: 'አሁን አስገባ',
    completeTitle: 'ፈተናው ተጠናቋል',
    timeUpTitle: 'ጊዜው አልቋል',
    passedLabel: 'የማለፊያ ውጤት (70%+)',
    needsReviewLabel: 'ተጨማሪ ክለሳ ያስፈልጋል',
    resultGood: 'ጥሩ ውጤት ነው። ጽንሰ-ሀሳቦቹን ለማጠናከር ያልተመለሱና የተሳሳቱ ጥያቄዎችን ይገምግሙ።',
    resultTry: 'ተጨማሪ ይለማመዱ። ቀጣዩን ጥናት ለማተኮር ከታች ያለውን የርዕስ ውጤት ይመልከቱ።',
    timeUpMsg: 'ጊዜው ስላለቀ ያስቀመጧቸው መልሶች በራስ-ሰር ተልከዋል።',
    scoreFraction: (c, t) => `${c} / ${t} ትክክል`,
    scoreLabel: 'ውጤትዎ',
    timeUsed: 'የወሰደው ጊዜ፦',
    tryAgain: 'እንደገና ይሞክሩ',
    newSetup: 'ማስተካከያ ቀይር',
    breakdownTitle: 'ውጤት በርዕስ',
    reviewTitle: 'የመልስ ግምገማ',
    filterAll: 'ሁሉም',
    filterIncorrect: 'ስህተት',
    filterCorrect: 'ትክክል',
    filterUnanswered: 'ያልተመለሰ',
    reviewEmpty: 'ከዚህ ማጣሪያ ጋር የሚዛመድ ጥያቄ የለም።',
    correctLabel: 'ትክክል',
    incorrectLabel: 'ትክክል አይደለም',
    unansweredLabel: 'ያልተመለሰ',
    yourAnswer: 'የእርስዎ መልስ፦',
    correctAnswer: 'ትክክለኛው መልስ፦',
    notAnswered: 'አልተመለሰም',
    explanation: 'ማብራሪያ፦',
    demoNote: 'እነዚህ ለልምምድ የተዘጋጁ ምሳሌ ጥያቄዎች ናቸው — ሁልጊዜ ከትምህርት ማስታወሻዎቻችሁ ጋር ያረጋግጡ።',
    footerNote: 'CS Exit Prep · ከ Firebase ጋር የተገናኘ የእንግሊዝኛ እና አማርኛ የፈተና ልምምድ።',
    backToSetup: 'ወደ ማስተካከያ ተመለስ',
    questionJumpAria: (n, state) => `ጥያቄ ${n}፣ ${state}`,
    languageAria: 'ቋንቋ ይምረጡ',
    navPrimaryAria: 'ዋና ማውጫ',
    examOverviewAria: 'የፈተና ማጠቃለያ',
    adminButton: 'አድሚን',
    logoutButton: 'ውጣ',
    authEyebrow: 'የተማሪ መግቢያ',
    authTitle: 'ወደ CS Exit Prep እንኳን በደህና መጡ',
    authSubtitle:
      'የፈተና ውጤቶችዎን በአሳሽ ውስጥ ለማስቀመጥ በትምህርት ቤት ኮድዎ እና በመታወቂያ ቁጥርዎ (ለምሳሌ 0083/23) ይግቡ ወይም ይመዝገቡ።',
    authPrototypeNote:
      'የአካባቢ ሚኒ-ዳታቤዝ ማስታወሻ፦ መለያዎችና የፈተና ውጤቶች በዚህ አሳሽ ውስጥ ብቻ ይቀመጣሉ። እውነተኛ ወይም በሌላ ቦታ የሚጠቀሙበትን የይለፍ ቃል አይጠቀሙ።',
    authTabLogin: 'ግባ',
    authTabRegister: 'ተመዝገብ',
    fieldSchoolCode: 'የትምህርት ቤት ኮድ',
    fieldSchoolCodeHint: 'ከትምህርት ቤትዎ የተሰጠ ኮድ ያስገቡ',
    fieldStudentName: 'ሙሉ ስም (የመጀመሪያና የአባት ስም)',
    fieldStudentId: 'የተማሪ መታወቂያ (ቁጥርና ፊደል/ምልክት)',
    fieldStudentIdHint: 'ቁጥርና ፊደል/ምልክት መቀላቀል አለበት (ምሳሌ፦ 0083/23 ወይም CS/0083/23)',
    fieldIdentifier: 'የተማሪ መታወቂያ ወይም ኢሜይል',
    fieldEmail: 'ኢሜይል',
    fieldPassword: 'የይለፍ ቃል',
    fieldCreatePassword: 'የይለፍ ቃል ይፍጠሩ (8+ ፊደላት/ቁጥሮች)',
    authPasswordNote:
      'የይለፍ ቃልዎ በግልጽ አይቀመጥም፤ salted SHA-256 hash ሆኖ ብቻ ይቀመጣል፣ በአድሚን ሰንጠረዥ ላይም አይታይም።',
    authSubmitLogin: 'ግባ',
    authSubmitRegister: 'የተማሪ መለያ ፍጠር',
    authWorking: 'እባክዎ ይጠብቁ...',
    errSchoolCode: 'ትክክለኛ ያልሆነ የትምህርት ቤት ኮድ። መዳረሻው ለተፈቀደላቸው ተማሪዎች ብቻ ነው።',
    errStudentName: 'የመጀመሪያ ስምና የአባት ስም ሁለቱንም ማስገባት ግዴታ ነው (ፊደላት ብቻ)።',
    errStudentId: 'መታወቂያው ቁጥርና ፊደል/ምልክት መቀላቀል አለበት፤ ቁጥር ብቻ ወይም ፊደል ብቻ አይፈቀድም (ምሳሌ፦ 0083/23)።',
    errEmail: 'ትክክለኛ የኢሜይል አድራሻ ያስገቡ።',
    errPassword: 'የይለፍ ቃል ቢያንስ 8 ቁምፊዎች መሆን አለበት።',
    errDuplicateId: 'ይህ የተማሪ መታወቂያ ቀድሞ ተመዝግቧል።',
    errDuplicateEmail: 'ይህ ኢሜይል ቀድሞ ተመዝግቧል።',
    errAccountNotFound: 'በዚህ የትምህርት ቤት ኮድ እና መታወቂያ ወይም ኢሜይል የተመዘገበ ተማሪ አልተገኘም።',
    errInvalidCredentials: 'የይለፍ ቃሉ ትክክል አይደለም። እንደገና ይሞክሩ።',
    signedInAs: 'የገቡት በ',
    myAttemptsStat: 'የተቀመጡ ሙከራዎች',
    bestScoreStat: 'ከፍተኛ ውጤት',
    averageScoreStat: 'አማካይ ውጤት',
    historyColDate: 'ቀን',
    historyColMode: 'ሁኔታ',
    historyColTopic: 'ርዕስ',
    historyColScore: 'ውጤት',
    historyColTime: 'ጊዜ',
    historyColStatus: 'ሁኔታ',
    historyToggleBreakdown: 'ርዕሶች',
    historyHideBreakdown: 'ደብቅ',
    adminTitle: 'የአድሚን ዳሽቦርድ',
    adminSubtitle: 'በዚህ አሳሽ ውስጥ የተቀመጡ መረጃዎች።',
    adminBackToSite: 'ወደ ፈተናዎች ተመለስ',
    adminStudentsStat: 'የተመዘገቡ ተማሪዎች',
    adminPrimarySchoolStat: 'የተፈቀዱ ትምህርት ቤቶች',
    adminResultsStat: 'የተቀመጡ ውጤቶች',
    adminTableHeading: 'የተማሪ ምዝገባዎች',
    adminTableNote: 'የይለፍ ቃላትና hash አይታዩም። መረጃውን ለማስቀመጥ ወደ ውጭ ይላኩ።',
    adminSearchPlaceholder: 'ስም፣ መታወቂያ (0083/23) ወይም ኢሜይል ፈልግ',
    adminColName: 'ስም',
    adminColId: 'መታወቂያ',
    adminColSchool: 'የት/ቤት ኮድ',
    adminColEmail: 'ኢሜይል',
    adminColAttempts: 'ሙከራዎች',
    adminColBest: 'ከፍተኛ',
    adminColRegistered: 'የተመዘገበበት',
    adminEmptyStudents: 'የሚዛመድ ተማሪ አልተገኘም።',
    adminRecentResultsHeading: 'የቅርብ ጊዜ የተማሪ ውጤቶች',
    adminEmptyResults: 'እስካሁን የተመዘገበ የፈተና ውጤት የለም።',
    adminExportCsv: 'CSV አውርድ',
    adminExportJson: 'JSON backup አውርድ',
    adminLock: 'አድሚን ቆልፍና ውጣ',
    adminSecurityNote:
      'የማከማቻ ገደብ፦ ይህ ሚኒ-ዳታቤዝ በዚህ አሳሽ ውስጥ ብቻ ይሰራል። መሳሪያውን የሚያገኝ ማንኛውም ሰው መረጃውን ማየት ወይም ማጽዳት ይችላል።',
    adminDialogSetupTitle: 'የአድሚን የይለፍ ቃል ያዘጋጁ',
    adminDialogUnlockTitle: 'የአድሚን ዳሽቦርድ ክፈት',
    adminDialogSetupDesc: 'የአካባቢ አድሚን ገጽን ለመክፈት ቢያንስ 8 ቁምፊ ያለው የይለፍ ቃል ይፍጠሩ።',
    adminDialogUnlockDesc: 'የተመዘገቡ ተማሪዎችንና ውጤቶችን ለማየት የአድሚን የይለፍ ቃልዎን ያስገቡ።',
    adminDialogPassphraseLabel: 'የአድሚን የይለፍ ቃል',
    adminDialogCancel: 'ሰርዝ',
    adminDialogCreate: 'ፍጠርና ክፈት',
    adminDialogUnlock: 'ክፈት',
    adminDialogErrShort: 'ቢያንስ 8 ቁምፊዎችን ይጠቀሙ።',
    adminDialogErrWrong: 'የአድሚን የይለፍ ቃሉ ትክክል አይደለም።',
    authCloudSubtitle:
      'ውጤቶችዎ በደህና እንዲቀመጡ በ Google ይግቡ፤ ከዚያ የትምህርት ቤት ኮድዎን እና መታወቂያ ቁጥርዎን (ለምሳሌ 0083/23) ያስገቡ።',
    authGoogleButton: 'በ Google ይቀጥሉ',
    authCloudNote:
      'የፈተና ውጤቶችዎና የጥናት እንቅስቃሴዎ በክላውድ ዳታቤዝ ስለሚቀመጡ ከማንኛውም ስልክ ወይም ኮምፒውተር ማየት ይችላሉ።',
    authCompleteProfileEyebrow: 'የመጀመሪያ ጊዜ ምዝገባ',
    authCompleteProfileTitle: 'የተማሪ መለያዎን ያረጋግጡ',
    ownerDetectedNote: 'የባለቤት (Owner) መለያ ታውቋል።',
    ownerOpenDashboard: 'የባለቤት ዳሽቦርድ ክፈት',
    showSchoolCodeAria: 'የትምህርት ቤት ኮድ አሳይ',
    hideSchoolCodeAria: 'የትምህርት ቤት ኮድ ደብቅ',
    useDifferentAccount: 'በሌላ የ Google መለያ ይግቡ',
    errGenericCloud: 'መለያዎን ማስቀመጥ አልተቻለም። እባክዎ እንደገና ይሞክሩ።',
    errGoogleSignIn: 'በ Google መግባት አልተሳካም። እባክዎ እንደገና ይሞክሩ።',
    errGoogleCancelled: 'መግቢያው ተሰርዟል። ለመግባት «በ Google ይቀጥሉ» የሚለውን ተጭነው ፍቃድ ይስጡ።',
    errGooglePopupBlocked: 'አሳሽዎ የመግቢያ መስኮቱን (popup) አግዶታል። እባክዎ popups ፈቅደው እንደገና ይሞክሩ።',
    errGoogleUnauthorizedDomain: 'ይህ ዶሜይን እስካሁን በ Firebase Authorized domains ውስጥ አልተፈቀደም።',
    loadingSession: 'መለያዎ በመጫን ላይ ነው...',
    adminCloudSubtitle:
      'ከሁሉም ተማሪዎች መሳሪያዎች የተሰበሰቡ ምዝገባዎች፣ የፈተና ውጤቶች እና የጥናት እንቅስቃሴ።',
    adminCloudTableNote:
      'የትምህርት ቤት ኮድ ተደብቋል። በመታወቂያ (ID)፣ በስም ወይም በኢሜይል ይፈልጉ ወይም ወደ ውጭ ይላኩ።',
    adminRefresh: 'አድስ',
    adminLoadError: 'መረጃዎቹን መጫን አልተቻለም። ግንኙነትዎን አረጋግጠው እንደገና ይሞክሩ።',
    adminTimedExamsStat: 'የተጠናቀቁ ፈተናዎች',
    adminStudySessionsStat: 'የተጠናቀቁ ጥናቶች',
    adminColStudy: 'ጥናት',
    adminColLastActive: 'የመጨረሻ እንቅስቃሴ',
    adminEmptyStudentsCloud: 'እስካሁን የሚዛመድ የተመዘገበ ተማሪ የለም።',
    adminDeleteAttempt: 'ውጤት ሰርዝ',
    modeTimedShort: 'ፈተና',
    modePracticeShort: 'ጥናት',
  },
};
