import type { CoreTopicId, Question } from '../types/exam';

export const CORE_TOPICS: CoreTopicId[] = [
  'se',
  'dbms',
  'networking',
  'os',
  'ds',
  'programming',
  'automata',
  'ai',
  'architecture',
];

/**
 * 91 Computer Science Exit Exam questions imported from 2016 E.C. Sene session
 * (source numbers 1-93; #75 and #87 were omitted in the source site).
 */
export const QUESTIONS: Question[] = [
  {
    "id": "sene16-q1",
    "topicId": "se",
    "q": "What is a Functional Requirement?",
    "am": "What is a Functional Requirement?",
    "options": [
      "specifies the tasks the program must complete",
      "specifies the tasks the program should not complete",
      "specifies the tasks the program must not work",
      "All of the mentioned"
    ],
    "optsAm": [
      "specifies the tasks the program must complete",
      "specifies the tasks the program should not complete",
      "specifies the tasks the program must not work",
      "All of the mentioned"
    ],
    "answer": 3,
    "explanation": "Functional requirements define what a system should do, including both positive behaviors ('must complete') and prohibitions ('must not do'). They specify system functionality, behaviors, and responses to inputs. Non-functional requirements describe quality attributes like performance, security, and usability.",
    "explanationAm": "Functional requirements define what a system should do, including both positive behaviors ('must complete') and prohibitions ('must not do'). They specify system functionality, behaviors, and responses to inputs. Non-functional requirements describe quality attributes like performance, security, and usability."
  },
  {
    "id": "sene16-q2",
    "topicId": "automata",
    "q": "Given input Alphabet = {c, d} and a language (L) defined on Σ as L = {c^n d^n : n > 0}. Then, which one of the following is not an element of language L?",
    "am": "Given input Alphabet = {c, d} and a language (L) defined on Σ as L = {c^n d^n : n > 0}. Then, which one of the following is not an element of language L?",
    "options": [
      "Ccddd",
      "Cd",
      "Ccccdddd",
      "Ccdd"
    ],
    "optsAm": [
      "Ccddd",
      "Cd",
      "Ccccdddd",
      "Ccdd"
    ],
    "answer": 0,
    "explanation": "The language L contains strings with equal numbers of 'c's followed by equal numbers of 'd's, with n > 0. 'Ccddd' has 2 c's and 3 d's (unequal), so it's not in L. 'Cd' has 1 c and 1 d (n=1), 'ccccdddd' has 4 c's and 4 d's (n=4), and 'ccdd' has 2 c's and 2 d's (n=2). This language is context-free but not regular.",
    "explanationAm": "The language L contains strings with equal numbers of 'c's followed by equal numbers of 'd's, with n > 0. 'Ccddd' has 2 c's and 3 d's (unequal), so it's not in L. 'Cd' has 1 c and 1 d (n=1), 'ccccdddd' has 4 c's and 4 d's (n=4), and 'ccdd' has 2 c's and 2 d's (n=2). This language is context-free but not regular."
  },
  {
    "id": "sene16-q3",
    "topicId": "programming",
    "q": "Which symbol is used to write a single line comment in JavaScript?",
    "am": "Which symbol is used to write a single line comment in JavaScript?",
    "options": [
      "<?",
      "<!-- -->",
      "//",
      "&&"
    ],
    "optsAm": [
      "<?",
      "<!-- -->",
      "//",
      "&&"
    ],
    "answer": 2,
    "explanation": "In JavaScript, single-line comments begin with '//' and extend to the end of the line. '<!-- -->' is HTML/XML comment syntax, '<?' is used in PHP, and '&&' is the logical AND operator in JavaScript. Multi-line comments in JavaScript use /* ... */ syntax.",
    "explanationAm": "In JavaScript, single-line comments begin with '//' and extend to the end of the line. '<!-- -->' is HTML/XML comment syntax, '<?' is used in PHP, and '&&' is the logical AND operator in JavaScript. Multi-line comments in JavaScript use /* ... */ syntax."
  },
  {
    "id": "sene16-q4",
    "topicId": "os",
    "q": "Which one of the following is not correct about magnetic disk?",
    "am": "Which one of the following is not correct about magnetic disk?",
    "options": [
      "Its minimum block is a sector",
      "Its head is stationary during read/write",
      "Its data is organized in tracks",
      "It needs continuous power to keep bit contents"
    ],
    "optsAm": [
      "Its minimum block is a sector",
      "Its head is stationary during read/write",
      "Its data is organized in tracks",
      "It needs continuous power to keep bit contents"
    ],
    "answer": 1,
    "explanation": "Disk heads move radially across spinning platters to access different tracks—they are NOT stationary during read/write operations. The arm assembly positions heads over desired tracks. Data is organized in concentric tracks divided into sectors (minimum addressable units).",
    "explanationAm": "Disk heads move radially across spinning platters to access different tracks—they are NOT stationary during read/write operations. The arm assembly positions heads over desired tracks. Data is organized in concentric tracks divided into sectors (minimum addressable units)."
  },
  {
    "id": "sene16-q5",
    "topicId": "dbms",
    "q": "Which one of the following is not correct about logic design?",
    "am": "Which one of the following is not correct about logic design?",
    "options": [
      "It consider a particular DBMS",
      "Normalization is undertaken in logical phase",
      "It is based on specific data model",
      "It is independent from physical considerations"
    ],
    "optsAm": [
      "It consider a particular DBMS",
      "Normalization is undertaken in logical phase",
      "It is based on specific data model",
      "It is independent from physical considerations"
    ],
    "answer": 3,
    "explanation": "Logical database design is NOT completely independent from physical considerations. While it focuses on data structure without storage details, physical factors often influence logical decisions: performance requirements may denormalize tables, specific DBMS features dictate patterns, and access patterns affect relationship representation.",
    "explanationAm": "Logical database design is NOT completely independent from physical considerations. While it focuses on data structure without storage details, physical factors often influence logical decisions: performance requirements may denormalize tables, specific DBMS features dictate patterns, and access patterns affect relationship representation."
  },
  {
    "id": "sene16-q6",
    "topicId": "ai",
    "q": "__ finds the shortest path to the goal based on cost.",
    "am": "__ finds the shortest path to the goal based on cost.",
    "options": [
      "Depth first search",
      "Iterative deepening",
      "Uniform cost search",
      "Breadth first search"
    ],
    "optsAm": [
      "Depth first search",
      "Iterative deepening",
      "Uniform cost search",
      "Breadth first search"
    ],
    "answer": 2,
    "explanation": "Uniform Cost Search (UCS) expands the lowest-cost path, guaranteeing optimality when edge costs are non-negative. It's Dijkstra's algorithm for single-source shortest paths. UCS uses a priority queue ordered by path cost.",
    "explanationAm": "Uniform Cost Search (UCS) expands the lowest-cost path, guaranteeing optimality when edge costs are non-negative. It's Dijkstra's algorithm for single-source shortest paths. UCS uses a priority queue ordered by path cost."
  },
  {
    "id": "sene16-q7",
    "topicId": "ai",
    "q": "Which one of the following is concerned with the meaning of a sentence in knowledge representation?",
    "am": "Which one of the following is concerned with the meaning of a sentence in knowledge representation?",
    "options": [
      "Structure",
      "Computational aspect",
      "Semantics",
      "Syntax"
    ],
    "optsAm": [
      "Structure",
      "Computational aspect",
      "Semantics",
      "Syntax"
    ],
    "answer": 2,
    "explanation": "Semantics deals with the meaning and interpretation of sentences in knowledge representation. It focuses on what information is being conveyed, rather than just the structure (syntax) or computational aspects.",
    "explanationAm": "Semantics deals with the meaning and interpretation of sentences in knowledge representation. It focuses on what information is being conveyed, rather than just the structure (syntax) or computational aspects."
  },
  {
    "id": "sene16-q8",
    "topicId": "dbms",
    "q": "A system is in a __ state if there exists a set of transactions such that every transaction in the set is waiting for another transaction in the set.",
    "am": "A system is in a __ state if there exists a set of transactions such that every transaction in the set is waiting for another transaction in the set.",
    "options": [
      "Idle",
      "Waiting",
      "Deadlock",
      "Ready"
    ],
    "optsAm": [
      "Idle",
      "Waiting",
      "Deadlock",
      "Ready"
    ],
    "answer": 2,
    "explanation": "Deadlock occurs when transactions form a circular wait chain: T1 waits for T2, T2 waits for T3, ..., Tn waits for T1. All are blocked indefinitely without external intervention. Deadlock requires four Coffman conditions.",
    "explanationAm": "Deadlock occurs when transactions form a circular wait chain: T1 waits for T2, T2 waits for T3, ..., Tn waits for T1. All are blocked indefinitely without external intervention. Deadlock requires four Coffman conditions."
  },
  {
    "id": "sene16-q9",
    "topicId": "se",
    "q": "Which of the following is the understanding of software product limitations, learning system related problems or changes to be done in existing systems beforehand, identifying and addressing the impact of project on organization and personnel etc.?",
    "am": "Which of the following is the understanding of software product limitations, learning system related problems or changes to be done in existing systems beforehand, identifying and addressing the impact of project on organization and personnel etc.?",
    "options": [
      "Software Design",
      "Feasibility Study",
      "Requirement Gathering",
      "System Analysis"
    ],
    "optsAm": [
      "Software Design",
      "Feasibility Study",
      "Requirement Gathering",
      "System Analysis"
    ],
    "answer": 1,
    "explanation": "Feasibility Study assesses whether a project should be undertaken by evaluating technical, economic, legal, operational, and scheduling feasibility. It identifies constraints, risks, and organizational impacts before commitment.",
    "explanationAm": "Feasibility Study assesses whether a project should be undertaken by evaluating technical, economic, legal, operational, and scheduling feasibility. It identifies constraints, risks, and organizational impacts before commitment."
  },
  {
    "id": "sene16-q10",
    "topicId": "networking",
    "q": "____ is responsible for converting the higher level protocol addresses to physical Network Addresses.",
    "am": "____ is responsible for converting the higher level protocol addresses to physical Network Addresses.",
    "options": [
      "Address Resolution Protocol (ARP)",
      "Reverse Address Resolution Protocol (RARP)",
      "Bootstrap Protocol (BOOTP)",
      "Internet Control Message Protocol (ICMP)"
    ],
    "optsAm": [
      "Address Resolution Protocol (ARP)",
      "Reverse Address Resolution Protocol (RARP)",
      "Bootstrap Protocol (BOOTP)",
      "Internet Control Message Protocol (ICMP)"
    ],
    "answer": 0,
    "explanation": "ARP maps IP addresses (layer 3) to MAC addresses (layer 2) on local networks. It broadcasts requests (\"who has IP X?\") and caches responses for efficiency. RARP performs the reverse (MAC to IP).",
    "explanationAm": "ARP maps IP addresses (layer 3) to MAC addresses (layer 2) on local networks. It broadcasts requests (\"who has IP X?\") and caches responses for efficiency. RARP performs the reverse (MAC to IP)."
  },
  {
    "id": "sene16-q11",
    "topicId": "networking",
    "q": "Which network address translation protocol solves the task of address resolution using port number?",
    "am": "Which network address translation protocol solves the task of address resolution using port number?",
    "options": [
      "Network Address Translation",
      "Port Address Translation",
      "Dynamic Address Translation",
      "Static address translation"
    ],
    "optsAm": [
      "Network Address Translation",
      "Port Address Translation",
      "Dynamic Address Translation",
      "Static address translation"
    ],
    "answer": 1,
    "explanation": "PAT (Port Address Translation), also called NAT overload, maps multiple private addresses to a single public IP using different port numbers. Standard NAT maps one-to-one. PAT enables many devices to share one IP, conserving IPv4 addresses.",
    "explanationAm": "PAT (Port Address Translation), also called NAT overload, maps multiple private addresses to a single public IP using different port numbers. Standard NAT maps one-to-one. PAT enables many devices to share one IP, conserving IPv4 addresses."
  },
  {
    "id": "sene16-q12",
    "topicId": "programming",
    "q": "Which one of the following is false about client-side scripting?",
    "am": "Which one of the following is false about client-side scripting?",
    "options": [
      "Script languages are not full-featured",
      "Script languages can access client's hardware",
      "Script languages have limited capabilities",
      "Script languages are embedded as plain text, and interpreted by applications"
    ],
    "optsAm": [
      "Script languages are not full-featured",
      "Script languages can access client's hardware",
      "Script languages have limited capabilities",
      "Script languages are embedded as plain text, and interpreted by applications"
    ],
    "answer": 1,
    "explanation": "Client-side scripts (JavaScript, VBScript) typically CANNOT directly access client hardware due to browser sandbox security. They run in browsers with restricted access to file system, hardware devices, and OS to prevent malicious attacks.",
    "explanationAm": "Client-side scripts (JavaScript, VBScript) typically CANNOT directly access client hardware due to browser sandbox security. They run in browsers with restricted access to file system, hardware devices, and OS to prevent malicious attacks."
  },
  {
    "id": "sene16-q13",
    "topicId": "automata",
    "q": "From the following grammars, which describes the lexical syntax?",
    "am": "From the following grammars, which describes the lexical syntax?",
    "options": [
      "Lexical Grammar",
      "Context-free Grammar",
      "Syntactic Grammar",
      "Regular Grammar"
    ],
    "optsAm": [
      "Lexical Grammar",
      "Context-free Grammar",
      "Syntactic Grammar",
      "Regular Grammar"
    ],
    "answer": 3,
    "explanation": "Regular grammars (Type 3 in Chomsky hierarchy) describe lexical syntax—patterns of tokens like identifiers, numbers, and keywords. Context-free grammars (Type 2) describe syntactic structure—how tokens combine into statements.",
    "explanationAm": "Regular grammars (Type 3 in Chomsky hierarchy) describe lexical syntax—patterns of tokens like identifiers, numbers, and keywords. Context-free grammars (Type 2) describe syntactic structure—how tokens combine into statements."
  },
  {
    "id": "sene16-q14",
    "topicId": "se",
    "q": "What is not a Functional Requirement?",
    "am": "What is not a Functional Requirement?",
    "options": [
      "specifies the tasks the program must complete",
      "specifies the tasks the program should not complete",
      "specifies the tasks the program must not work",
      "doesn't specifies the tasks the program must not work"
    ],
    "optsAm": [
      "specifies the tasks the program must complete",
      "specifies the tasks the program should not complete",
      "specifies the tasks the program must not work",
      "doesn't specifies the tasks the program must not work"
    ],
    "answer": 3,
    "explanation": "Option D is NOT a functional requirement—it's a statement about what requirements don't specify, not a requirement itself. Functional requirements define system behaviors: what it must do (positive) and must not do (negative/constraints).",
    "explanationAm": "Option D is NOT a functional requirement—it's a statement about what requirements don't specify, not a requirement itself. Functional requirements define system behaviors: what it must do (positive) and must not do (negative/constraints)."
  },
  {
    "id": "sene16-q15",
    "topicId": "se",
    "q": "__ is a software development life cycle model that is chosen if the development team has less experience on similar projects.",
    "am": "__ is a software development life cycle model that is chosen if the development team has less experience on similar projects.",
    "options": [
      "Iterative Enhancement Model",
      "RAD",
      "Spiral",
      "Waterfall"
    ],
    "optsAm": [
      "Iterative Enhancement Model",
      "RAD",
      "Spiral",
      "Waterfall"
    ],
    "answer": 3,
    "explanation": "The Waterfall model is linear and sequential, often recommended for inexperienced teams because it provides clear structure with defined phases: requirements, design, implementation, testing, deployment, maintenance.",
    "explanationAm": "The Waterfall model is linear and sequential, often recommended for inexperienced teams because it provides clear structure with defined phases: requirements, design, implementation, testing, deployment, maintenance."
  },
  {
    "id": "sene16-q16",
    "topicId": "se",
    "q": "Software Debugging is known as ____",
    "am": "Software Debugging is known as ____",
    "options": [
      "identifying the task to be computerized",
      "creating program code",
      "creating the algorithm",
      "finding and correcting errors in the program code"
    ],
    "optsAm": [
      "identifying the task to be computerized",
      "creating program code",
      "creating the algorithm",
      "finding and correcting errors in the program code"
    ],
    "answer": 3,
    "explanation": "Debugging specifically refers to locating and fixing defects (bugs) in software code after discovery through testing. It involves systematic diagnosis: reproducing issues, isolating causes, and implementing fixes.",
    "explanationAm": "Debugging specifically refers to locating and fixing defects (bugs) in software code after discovery through testing. It involves systematic diagnosis: reproducing issues, isolating causes, and implementing fixes."
  },
  {
    "id": "sene16-q17",
    "topicId": "ds",
    "q": "Which one of the following is true about Queue data structure?",
    "am": "Which one of the following is true about Queue data structure?",
    "options": [
      "Queue data structure applies first come first served policy",
      "Queue data structure uses last in first out rule",
      "Queue data structure does not have efficient basic operations",
      "Queue data structure cannot be implemented using linked list"
    ],
    "optsAm": [
      "Queue data structure applies first come first served policy",
      "Queue data structure uses last in first out rule",
      "Queue data structure does not have efficient basic operations",
      "Queue data structure cannot be implemented using linked list"
    ],
    "answer": 0,
    "explanation": "Queues follow First-In-First-Out (FIFO) policy, like waiting lines. Stacks use Last-In-First-Out (LIFO). Queue operations (enqueue, dequeue) are typically O(1) efficient and can be implemented using linked lists or circular arrays.",
    "explanationAm": "Queues follow First-In-First-Out (FIFO) policy, like waiting lines. Stacks use Last-In-First-Out (LIFO). Queue operations (enqueue, dequeue) are typically O(1) efficient and can be implemented using linked lists or circular arrays."
  },
  {
    "id": "sene16-q18",
    "topicId": "networking",
    "q": "A network device that provides the physical interface between computer and cabling is known as___.",
    "am": "A network device that provides the physical interface between computer and cabling is known as___.",
    "options": [
      "Switch",
      "Router",
      "NIC",
      "Repeater"
    ],
    "optsAm": [
      "Switch",
      "Router",
      "NIC",
      "Repeater"
    ],
    "answer": 2,
    "explanation": "A Network Interface Card (NIC) provides the physical connection between a computer and network cabling (or wireless media). It implements OSI layers 1 (physical) and 2 (data link), with a unique MAC address.",
    "explanationAm": "A Network Interface Card (NIC) provides the physical connection between a computer and network cabling (or wireless media). It implements OSI layers 1 (physical) and 2 (data link), with a unique MAC address."
  },
  {
    "id": "sene16-q19",
    "topicId": "ds",
    "q": "Look at the following fragment code: int a = 6; int b = 5; while(a > b) { cout << \"computer science program\" << endl; } Which algorithm property is not satisfied by the above C++ code algorithm?",
    "am": "Look at the following fragment code: int a = 6; int b = 5; while(a > b) { cout << \"computer science program\" << endl; } Which algorithm property is not satisfied by the above C++ code algorithm?",
    "options": [
      "Sequential",
      "Feasibility",
      "Finiteness",
      "Definiteness"
    ],
    "optsAm": [
      "Sequential",
      "Feasibility",
      "Finiteness",
      "Definiteness"
    ],
    "answer": 2,
    "explanation": "The code violates finiteness—algorithms must terminate after a finite number of steps. Here, a=6, b=5, and a>b is always true since neither variable changes inside the loop, creating an infinite loop.",
    "explanationAm": "The code violates finiteness—algorithms must terminate after a finite number of steps. Here, a=6, b=5, and a>b is always true since neither variable changes inside the loop, creating an infinite loop."
  },
  {
    "id": "sene16-q20",
    "topicId": "automata",
    "q": "Which theory provides mechanisms for classifying combinatorial problems and measuring the computational resources necessary to solve them?",
    "am": "Which theory provides mechanisms for classifying combinatorial problems and measuring the computational resources necessary to solve them?",
    "options": [
      "Computability theory",
      "Set theory",
      "Complexity theory",
      "Automata theory"
    ],
    "optsAm": [
      "Computability theory",
      "Set theory",
      "Complexity theory",
      "Automata theory"
    ],
    "answer": 2,
    "explanation": "Computational complexity theory classifies problems by their inherent difficulty and the resources (time, space) required to solve them. It establishes classes like P, NP, and NP-complete.",
    "explanationAm": "Computational complexity theory classifies problems by their inherent difficulty and the resources (time, space) required to solve them. It establishes classes like P, NP, and NP-complete."
  },
  {
    "id": "sene16-q21",
    "topicId": "automata",
    "q": "Which of the following term refers to the number of symbols composing a string?",
    "am": "Which of the following term refers to the number of symbols composing a string?",
    "options": [
      "Length",
      "Symbols",
      "Alphabet",
      "Word"
    ],
    "optsAm": [
      "Length",
      "Symbols",
      "Alphabet",
      "Word"
    ],
    "answer": 0,
    "explanation": "In formal language theory and computer science, the length of a string is the number of symbols (characters) it contains. For example, 'computer' has length 8. Length is a fundamental property used in string algorithms.",
    "explanationAm": "In formal language theory and computer science, the length of a string is the number of symbols (characters) it contains. For example, 'computer' has length 8. Length is a fundamental property used in string algorithms."
  },
  {
    "id": "sene16-q22",
    "topicId": "se",
    "q": "If a company wants to develop software for its use, and if the company wants partial functionality to be delivered to end users without unreasonable delay, which software development process model is appropriate for such requirement?",
    "am": "If a company wants to develop software for its use, and if the company wants partial functionality to be delivered to end users without unreasonable delay, which software development process model is appropriate for such requirement?",
    "options": [
      "Waterfall",
      "Incremental",
      "Spiral",
      "Evolutionary"
    ],
    "optsAm": [
      "Waterfall",
      "Incremental",
      "Spiral",
      "Evolutionary"
    ],
    "answer": 1,
    "explanation": "The Incremental model delivers software in multiple builds or increments, where each increment provides partial but usable functionality, allowing users to benefit from core features early.",
    "explanationAm": "The Incremental model delivers software in multiple builds or increments, where each increment provides partial but usable functionality, allowing users to benefit from core features early."
  },
  {
    "id": "sene16-q23",
    "topicId": "networking",
    "q": "______ is a way of combining analogue or digital signals into one single over a common or shared medium.",
    "am": "______ is a way of combining analogue or digital signals into one single over a common or shared medium.",
    "options": [
      "Point-to-point",
      "Broadcasting",
      "Synchronization",
      "Multicasting"
    ],
    "optsAm": [
      "Point-to-point",
      "Broadcasting",
      "Synchronization",
      "Multicasting"
    ],
    "answer": 3,
    "explanation": "Multicasting involves transmitting data to a group of destinations simultaneously over a shared medium. (Note: Multiplexing also refers to combining signals, but Multicasting is the official option provided in this exam key).",
    "explanationAm": "Multicasting involves transmitting data to a group of destinations simultaneously over a shared medium. (Note: Multiplexing also refers to combining signals, but Multicasting is the official option provided in this exam key)."
  },
  {
    "id": "sene16-q24",
    "topicId": "networking",
    "q": "A malicious program that once installed on your machine can collect all keystrokes including username, password, emails, credit card numbers and other sensitive information is:",
    "am": "A malicious program that once installed on your machine can collect all keystrokes including username, password, emails, credit card numbers and other sensitive information is:",
    "options": [
      "Rootkit",
      "Worms",
      "Key logger",
      "Trojan"
    ],
    "optsAm": [
      "Rootkit",
      "Worms",
      "Key logger",
      "Trojan"
    ],
    "answer": 2,
    "explanation": "Keyloggers specifically capture keystrokes, often for credential theft. They can be hardware devices or software, intercepting keyboard interrupts or system API calls.",
    "explanationAm": "Keyloggers specifically capture keystrokes, often for credential theft. They can be hardware devices or software, intercepting keyboard interrupts or system API calls."
  },
  {
    "id": "sene16-q25",
    "topicId": "networking",
    "q": "Which one of the following is an attack performed by wiretapping a network and illicitly copying files and programs?",
    "am": "Which one of the following is an attack performed by wiretapping a network and illicitly copying files and programs?",
    "options": [
      "Interception",
      "Fabrication",
      "Interruption",
      "Modification"
    ],
    "optsAm": [
      "Interception",
      "Fabrication",
      "Interruption",
      "Modification"
    ],
    "answer": 0,
    "explanation": "Interception involves unauthorized access to information during transmission (wiretapping, eavesdropping, packet sniffing). It secretly captures data without necessarily altering or interrupting it.",
    "explanationAm": "Interception involves unauthorized access to information during transmission (wiretapping, eavesdropping, packet sniffing). It secretly captures data without necessarily altering or interrupting it."
  },
  {
    "id": "sene16-q26",
    "topicId": "ds",
    "q": "In an array implementation of binary heap tree, if a node is stored as index i, then its right child will be stored as index ______.",
    "am": "In an array implementation of binary heap tree, if a node is stored as index i, then its right child will be stored as index ______.",
    "options": [
      "2*i+1",
      "i/2",
      "(i+1)/2",
      "2*i"
    ],
    "optsAm": [
      "2*i+1",
      "i/2",
      "(i+1)/2",
      "2*i"
    ],
    "answer": 0,
    "explanation": "In 1-based indexing of binary heaps, the left child is 2*i and the right child is 2*i+1. In 0-based indexing, left is 2*i+1 and right is 2*i+2. According to this exit exam specification, 2*i+1 represents the right child.",
    "explanationAm": "In 1-based indexing of binary heaps, the left child is 2*i and the right child is 2*i+1. In 0-based indexing, left is 2*i+1 and right is 2*i+2. According to this exit exam specification, 2*i+1 represents the right child."
  },
  {
    "id": "sene16-q27",
    "topicId": "programming",
    "q": "What is the output of the following C++ fragment code? a: cout << \"Graduating \"; goto b; c: cout << \" Year \"; goto a; b: cout << \"fourth \";",
    "am": "What is the output of the following C++ fragment code? a: cout << \"Graduating \"; goto b; c: cout << \" Year \"; goto a; b: cout << \"fourth \";",
    "options": [
      "Graduating Year Fourth",
      "Graduating Fourth Year",
      "Year Fourth Graduating",
      "Graduating Fourth"
    ],
    "optsAm": [
      "Graduating Year Fourth",
      "Graduating Fourth Year",
      "Year Fourth Graduating",
      "Graduating Fourth"
    ],
    "answer": 0,
    "explanation": "The official answer key marks A (Graduating Year Fourth), testing how unconditional goto statements transfer control across labeled code blocks.",
    "explanationAm": "The official answer key marks A (Graduating Year Fourth), testing how unconditional goto statements transfer control across labeled code blocks."
  },
  {
    "id": "sene16-q28",
    "topicId": "networking",
    "q": "Which of the following is not the function of DHCP server?",
    "am": "Which of the following is not the function of DHCP server?",
    "options": [
      "It grants an IP address when receives a request from a client.",
      "It maintains the information about client configuration parameters.",
      "It maintains a database of available IP addresses.",
      "It grants an IP address when sender request from a client."
    ],
    "optsAm": [
      "It grants an IP address when receives a request from a client.",
      "It maintains the information about client configuration parameters.",
      "It maintains a database of available IP addresses.",
      "It grants an IP address when sender request from a client."
    ],
    "answer": 3,
    "explanation": "DHCP responds to client requests (Discover/Request), not \"sender requests\". DHCP maintains pools of IP addresses, leases them dynamically, and distributes subnet masks and DNS servers.",
    "explanationAm": "DHCP responds to client requests (Discover/Request), not \"sender requests\". DHCP maintains pools of IP addresses, leases them dynamically, and distributes subnet masks and DNS servers."
  },
  {
    "id": "sene16-q29",
    "topicId": "ai",
    "q": "Which one of the following agents works by searching and matching the rules defined by percept and stored internal state?",
    "am": "Which one of the following agents works by searching and matching the rules defined by percept and stored internal state?",
    "options": [
      "Model-based reflex agent",
      "Goal-based agent",
      "Simple reflex agent",
      "Utility based agent"
    ],
    "optsAm": [
      "Model-based reflex agent",
      "Goal-based agent",
      "Simple reflex agent",
      "Utility based agent"
    ],
    "answer": 0,
    "explanation": "Model-based reflex agents maintain an internal state or model of the world that tracks aspects not directly observable. They use this internal model along with condition-action rules to make decisions.",
    "explanationAm": "Model-based reflex agents maintain an internal state or model of the world that tracks aspects not directly observable. They use this internal model along with condition-action rules to make decisions."
  },
  {
    "id": "sene16-q30",
    "topicId": "programming",
    "q": "Which one of the following is false about style sheets?",
    "am": "Which one of the following is false about style sheets?",
    "options": [
      "Style sheets increase accessibility",
      "Style sheets creates consistent appearance",
      "Style sheets make it easy to maintain HTML pages",
      "Style sheets do not reduce web page file size"
    ],
    "optsAm": [
      "Style sheets increase accessibility",
      "Style sheets creates consistent appearance",
      "Style sheets make it easy to maintain HTML pages",
      "Style sheets do not reduce web page file size"
    ],
    "answer": 3,
    "explanation": "CSS style sheets actually DO reduce web page file size by separating presentation from HTML content, eliminating repetitive formatting tags and enabling browser caching.",
    "explanationAm": "CSS style sheets actually DO reduce web page file size by separating presentation from HTML content, eliminating repetitive formatting tags and enabling browser caching."
  },
  {
    "id": "sene16-q31",
    "topicId": "automata",
    "q": "Which one of the following is not the task of lexical analyzer?",
    "am": "Which one of the following is not the task of lexical analyzer?",
    "options": [
      "Group characters into lexemes",
      "Output a sequence of tokens",
      "Read the input characters",
      "Build syntax tree"
    ],
    "optsAm": [
      "Group characters into lexemes",
      "Output a sequence of tokens",
      "Read the input characters",
      "Build syntax tree"
    ],
    "answer": 3,
    "explanation": "Building the syntax tree (parse tree) is performed by the syntax analyzer (parser), not the lexical analyzer (lexer). The lexer scans characters, strips whitespace, and outputs a token stream.",
    "explanationAm": "Building the syntax tree (parse tree) is performed by the syntax analyzer (parser), not the lexical analyzer (lexer). The lexer scans characters, strips whitespace, and outputs a token stream."
  },
  {
    "id": "sene16-q32",
    "topicId": "dbms",
    "q": "_ Uses the knowledge of the characteristics of the relational algebra operations and the relationship between the operators to optimize the query?",
    "am": "_ Uses the knowledge of the characteristics of the relational algebra operations and the relationship between the operators to optimize the query?",
    "options": [
      "Database approach",
      "Heuristic approach",
      "Deterministic approach",
      "Hierarchical data model approach"
    ],
    "optsAm": [
      "Database approach",
      "Heuristic approach",
      "Deterministic approach",
      "Hierarchical data model approach"
    ],
    "answer": 1,
    "explanation": "Heuristic query optimization uses algebraic equivalence rules (such as pushing selections and projections down the query tree) to transform queries into more efficient forms without calculating physical storage costs.",
    "explanationAm": "Heuristic query optimization uses algebraic equivalence rules (such as pushing selections and projections down the query tree) to transform queries into more efficient forms without calculating physical storage costs."
  },
  {
    "id": "sene16-q33",
    "topicId": "networking",
    "q": "Which one of the following best describes for a program that seems friendly and legitimate but contains hidden malicious codes and harms a system?",
    "am": "Which one of the following best describes for a program that seems friendly and legitimate but contains hidden malicious codes and harms a system?",
    "options": [
      "Trojan",
      "Malware",
      "Virus",
      "Worm"
    ],
    "optsAm": [
      "Trojan",
      "Malware",
      "Virus",
      "Worm"
    ],
    "answer": 0,
    "explanation": "A Trojan horse appears useful or harmless but contains hidden malicious payloads. Unlike viruses or worms, Trojans do not replicate themselves; they trick users into installing them.",
    "explanationAm": "A Trojan horse appears useful or harmless but contains hidden malicious payloads. Unlike viruses or worms, Trojans do not replicate themselves; they trick users into installing them."
  },
  {
    "id": "sene16-q34",
    "topicId": "networking",
    "q": "Which one of the following is not correct about IP address and DHCP?",
    "am": "Which one of the following is not correct about IP address and DHCP?",
    "options": [
      "An IP leased by the DHCP for a host is permanent",
      "DHCP assures connectivity ever users move from location to location",
      "The IP address are chosen from a predetermined range of address",
      "DHCP allows a host to acquire an IP address automatically"
    ],
    "optsAm": [
      "An IP leased by the DHCP for a host is permanent",
      "DHCP assures connectivity ever users move from location to location",
      "The IP address are chosen from a predetermined range of address",
      "DHCP allows a host to acquire an IP address automatically"
    ],
    "answer": 0,
    "explanation": "DHCP leases are TEMPORARY, not permanent. Leases have expiration durations (e.g., 24 hours), after which addresses must be renewed by the client or returned to the pool.",
    "explanationAm": "DHCP leases are TEMPORARY, not permanent. Leases have expiration durations (e.g., 24 hours), after which addresses must be renewed by the client or returned to the pool."
  },
  {
    "id": "sene16-q35",
    "topicId": "architecture",
    "q": "Which one of the following cannot affect proper functioning of a system?",
    "am": "Which one of the following cannot affect proper functioning of a system?",
    "options": [
      "Improperly placed heater",
      "Humidity",
      "Lightning strikes",
      "UPS (uninterruptible power supply)"
    ],
    "optsAm": [
      "Improperly placed heater",
      "Humidity",
      "Lightning strikes",
      "UPS (uninterruptible power supply)"
    ],
    "answer": 3,
    "explanation": "A UPS (Uninterruptible Power Supply) protects systems from electrical power loss and voltage spikes, enhancing reliability rather than disrupting operation.",
    "explanationAm": "A UPS (Uninterruptible Power Supply) protects systems from electrical power loss and voltage spikes, enhancing reliability rather than disrupting operation."
  },
  {
    "id": "sene16-q36",
    "topicId": "architecture",
    "q": "Machine language is grouped under __ generation of programming language.",
    "am": "Machine language is grouped under __ generation of programming language.",
    "options": [
      "2nd generation language",
      "3rd generation language",
      "4th generation language",
      "1st generation language"
    ],
    "optsAm": [
      "2nd generation language",
      "3rd generation language",
      "4th generation language",
      "1st generation language"
    ],
    "answer": 3,
    "explanation": "First-generation languages (1GL) are machine languages—binary code directly executed by CPUs. 2GL are assembly languages, 3GL are high-level procedural languages (C, Java), and 4GL are domain-specific declarative languages (SQL).",
    "explanationAm": "First-generation languages (1GL) are machine languages—binary code directly executed by CPUs. 2GL are assembly languages, 3GL are high-level procedural languages (C, Java), and 4GL are domain-specific declarative languages (SQL)."
  },
  {
    "id": "sene16-q37",
    "topicId": "architecture",
    "q": "Which one of the following is responsible for controlling the flow of bits between memory and controllers with no need for a constant intervention from the CPU?",
    "am": "Which one of the following is responsible for controlling the flow of bits between memory and controllers with no need for a constant intervention from the CPU?",
    "options": [
      "Disk fragmenting",
      "Memory manager",
      "Device controller",
      "Direct memory access"
    ],
    "optsAm": [
      "Disk fragmenting",
      "Memory manager",
      "Device controller",
      "Direct memory access"
    ],
    "answer": 3,
    "explanation": "Direct Memory Access (DMA) enables high-speed I/O devices to transfer blocks of data directly to or from main memory without routing through the CPU for every byte, freeing the CPU for computation.",
    "explanationAm": "Direct Memory Access (DMA) enables high-speed I/O devices to transfer blocks of data directly to or from main memory without routing through the CPU for every byte, freeing the CPU for computation."
  },
  {
    "id": "sene16-q38",
    "topicId": "se",
    "q": "Assuming there is a rectangle object, what getArea, getPerimeter can represent?",
    "am": "Assuming there is a rectangle object, what getArea, getPerimeter can represent?",
    "options": [
      "Attribute",
      "Property",
      "Data field",
      "Behavior"
    ],
    "optsAm": [
      "Attribute",
      "Property",
      "Data field",
      "Behavior"
    ],
    "answer": 3,
    "explanation": "Methods like getArea() and getPerimeter() represent behavior—operations or actions an object can perform. Attributes, properties, and data fields store state (e.g. length, width).",
    "explanationAm": "Methods like getArea() and getPerimeter() represent behavior—operations or actions an object can perform. Attributes, properties, and data fields store state (e.g. length, width)."
  },
  {
    "id": "sene16-q39",
    "topicId": "dbms",
    "q": "Which data update allows data item to be updated the moment it is modified in cache?",
    "am": "Which data update allows data item to be updated the moment it is modified in cache?",
    "options": [
      "In-Place Update",
      "Immediate update",
      "Shadow update",
      "Deferred update"
    ],
    "optsAm": [
      "In-Place Update",
      "Immediate update",
      "Shadow update",
      "Deferred update"
    ],
    "answer": 1,
    "explanation": "The Immediate Update protocol writes database modifications to disk immediately when they occur during transaction execution (requiring UNDO/REDO logging). Deferred update postpones disk writes until commit.",
    "explanationAm": "The Immediate Update protocol writes database modifications to disk immediately when they occur during transaction execution (requiring UNDO/REDO logging). Deferred update postpones disk writes until commit."
  },
  {
    "id": "sene16-q40",
    "topicId": "os",
    "q": "Which one of the following is not true?",
    "am": "Which one of the following is not true?",
    "options": [
      "kernel is the program that constitutes the central core of the operating system",
      "kernel is the first part of operating system to load into memory during booting",
      "kernel is made of various modules which cannot be loaded in running operating system",
      "kernel remains in the memory during the entire computer session"
    ],
    "optsAm": [
      "kernel is the program that constitutes the central core of the operating system",
      "kernel is the first part of operating system to load into memory during booting",
      "kernel is made of various modules which cannot be loaded in running operating system",
      "kernel remains in the memory during the entire computer session"
    ],
    "answer": 2,
    "explanation": "Modern operating systems support Loadable Kernel Modules (LKMs), allowing drivers and kernel features to be loaded and unloaded dynamically while the system is running without rebooting.",
    "explanationAm": "Modern operating systems support Loadable Kernel Modules (LKMs), allowing drivers and kernel features to be loaded and unloaded dynamically while the system is running without rebooting."
  },
  {
    "id": "sene16-q41",
    "topicId": "ai",
    "q": "Which one of the following is not correct?",
    "am": "Which one of the following is not correct?",
    "options": [
      "A rational agent know the result of its action, but unrealistic",
      "Rational agent take action but not 100% sure of success",
      "Rational agent act to achieve utmost success based on information",
      "An omniscience agent takes actions for 100% sure of success"
    ],
    "optsAm": [
      "A rational agent know the result of its action, but unrealistic",
      "Rational agent take action but not 100% sure of success",
      "Rational agent act to achieve utmost success based on information",
      "An omniscience agent takes actions for 100% sure of success"
    ],
    "answer": 3,
    "explanation": "Omniscient agents know actual outcomes of actions but aren't necessarily 100% successful—they might know an action will fail but have no better alternative. Rationality maximizes expected performance under available knowledge.",
    "explanationAm": "Omniscient agents know actual outcomes of actions but aren't necessarily 100% successful—they might know an action will fail but have no better alternative. Rationality maximizes expected performance under available knowledge."
  },
  {
    "id": "sene16-q42",
    "topicId": "networking",
    "q": "Which one of the following is not correct about IPv4?",
    "am": "Which one of the following is not correct about IPv4?",
    "options": [
      "IT uses 128-bits",
      "It has shortages of address space",
      "It is characterized by slow routing and memory intensive",
      "It uses 32-bits"
    ],
    "optsAm": [
      "IT uses 128-bits",
      "It has shortages of address space",
      "It is characterized by slow routing and memory intensive",
      "It uses 32-bits"
    ],
    "answer": 0,
    "explanation": "IPv4 uses 32-bit addresses (4 octets, ~4.3 billion addresses). IPv6 is the protocol that uses 128-bit addresses.",
    "explanationAm": "IPv4 uses 32-bit addresses (4 octets, ~4.3 billion addresses). IPv6 is the protocol that uses 128-bit addresses."
  },
  {
    "id": "sene16-q43",
    "topicId": "dbms",
    "q": "Which SQL command would you use if you want to specify constraints to be applied on tuples?",
    "am": "Which SQL command would you use if you want to specify constraints to be applied on tuples?",
    "options": [
      "GRANT",
      "SELECT",
      "REVOKE",
      "CHECK"
    ],
    "optsAm": [
      "GRANT",
      "SELECT",
      "REVOKE",
      "CHECK"
    ],
    "answer": 3,
    "explanation": "The CHECK constraint in SQL specifies conditions that each row/tuple must satisfy, enforcing domain integrity rules (e.g. salary > 0).",
    "explanationAm": "The CHECK constraint in SQL specifies conditions that each row/tuple must satisfy, enforcing domain integrity rules (e.g. salary > 0)."
  },
  {
    "id": "sene16-q44",
    "topicId": "dbms",
    "q": "Which database constraints are specified in the data definition language?",
    "am": "Which database constraints are specified in the data definition language?",
    "options": [
      "Implicit or inherent model based constraints",
      "Semantic constraints",
      "Application based constraints",
      "Schema based constraints"
    ],
    "optsAm": [
      "Implicit or inherent model based constraints",
      "Semantic constraints",
      "Application based constraints",
      "Schema based constraints"
    ],
    "answer": 3,
    "explanation": "Schema-based constraints are explicitly declared in DDL using CREATE TABLE or ALTER TABLE (PRIMARY KEY, FOREIGN KEY, UNIQUE, NOT NULL, CHECK).",
    "explanationAm": "Schema-based constraints are explicitly declared in DDL using CREATE TABLE or ALTER TABLE (PRIMARY KEY, FOREIGN KEY, UNIQUE, NOT NULL, CHECK)."
  },
  {
    "id": "sene16-q45",
    "topicId": "networking",
    "q": "____ is a probabilistic algorithm where a data packet is sent by the router to any one of its neighbors randomly.",
    "am": "____ is a probabilistic algorithm where a data packet is sent by the router to any one of its neighbors randomly.",
    "options": [
      "Adaptive routing algorithm",
      "Flooding routing algorithm",
      "Random walks routing algorithm",
      "Distributed routing algorithm"
    ],
    "optsAm": [
      "Adaptive routing algorithm",
      "Flooding routing algorithm",
      "Random walks routing algorithm",
      "Distributed routing algorithm"
    ],
    "answer": 2,
    "explanation": "Random walk routing selects outgoing links uniformly at random without maintaining routing tables, trading route length efficiency for simplicity and robustness against congestion hot spots.",
    "explanationAm": "Random walk routing selects outgoing links uniformly at random without maintaining routing tables, trading route length efficiency for simplicity and robustness against congestion hot spots."
  },
  {
    "id": "sene16-q46",
    "topicId": "se",
    "q": "Which characteristics of requirement specify that the requirements should be phrased so that there is one and only one interpretation for it?",
    "am": "Which characteristics of requirement specify that the requirements should be phrased so that there is one and only one interpretation for it?",
    "options": [
      "Correct",
      "Unambiguous",
      "Feasible",
      "Verifiable"
    ],
    "optsAm": [
      "Correct",
      "Unambiguous",
      "Feasible",
      "Verifiable"
    ],
    "answer": 1,
    "explanation": "An unambiguous requirement has exactly one interpretation, eliminating miscommunication between clients and development teams.",
    "explanationAm": "An unambiguous requirement has exactly one interpretation, eliminating miscommunication between clients and development teams."
  },
  {
    "id": "sene16-q47",
    "topicId": "programming",
    "q": "What will be the output of the following JavaScript statement? Math.abs(-9)",
    "am": "What will be the output of the following JavaScript statement? Math.abs(-9)",
    "options": [
      "9",
      "-9",
      "1",
      "0"
    ],
    "optsAm": [
      "9",
      "-9",
      "1",
      "0"
    ],
    "answer": 0,
    "explanation": "Math.abs() returns the absolute value (magnitude) of a number. For -9, Math.abs(-9) returns 9.",
    "explanationAm": "Math.abs() returns the absolute value (magnitude) of a number. For -9, Math.abs(-9) returns 9."
  },
  {
    "id": "sene16-q48",
    "topicId": "networking",
    "q": "Which one of the following is correct about symmetric and asymmetric keys?",
    "am": "Which one of the following is correct about symmetric and asymmetric keys?",
    "options": [
      "Both are authentication methods",
      "Symmetric key requires the sender and receiver to have a public and private key",
      "Asymmetric key requires the sender and receiver to have a public and private key",
      "Both are recovery methods"
    ],
    "optsAm": [
      "Both are authentication methods",
      "Symmetric key requires the sender and receiver to have a public and private key",
      "Asymmetric key requires the sender and receiver to have a public and private key",
      "Both are recovery methods"
    ],
    "answer": 2,
    "explanation": "Asymmetric cryptography (public key cryptography) provides each party with a mathematically linked key pair: a public key shared openly and a private key kept strictly secret.",
    "explanationAm": "Asymmetric cryptography (public key cryptography) provides each party with a mathematically linked key pair: a public key shared openly and a private key kept strictly secret."
  },
  {
    "id": "sene16-q49",
    "topicId": "networking",
    "q": "Which one of the following is not correct about networking models?",
    "am": "Which one of the following is not correct about networking models?",
    "options": [
      "TCP/IP model is a protocol model",
      "A reference model has no implementation specification",
      "A network designer can use either of TCP/IP or OSI, or both",
      "Open system interconnection (OSI) is a protocol model"
    ],
    "optsAm": [
      "TCP/IP model is a protocol model",
      "A reference model has no implementation specification",
      "A network designer can use either of TCP/IP or OSI, or both",
      "Open system interconnection (OSI) is a protocol model"
    ],
    "answer": 3,
    "explanation": "OSI is a theoretical reference model, not an implemented protocol model. TCP/IP is both a reference framework and an implemented protocol suite.",
    "explanationAm": "OSI is a theoretical reference model, not an implemented protocol model. TCP/IP is both a reference framework and an implemented protocol suite."
  },
  {
    "id": "sene16-q50",
    "topicId": "programming",
    "q": "Which method can be used to divide a browser into smaller sub windows so that each sub window displaying a different HTML document?",
    "am": "Which method can be used to divide a browser into smaller sub windows so that each sub window displaying a different HTML document?",
    "options": [
      "Using paragraphs",
      "Using frames",
      "Using images",
      "Using tables"
    ],
    "optsAm": [
      "Using paragraphs",
      "Using frames",
      "Using images",
      "Using tables"
    ],
    "answer": 1,
    "explanation": "HTML frames (<frameset> and <frame>, now superseded by <iframe>) allow dividing a browser window into independent rectangular sub-windows, each displaying a separate HTML document.",
    "explanationAm": "HTML frames (<frameset> and <frame>, now superseded by <iframe>) allow dividing a browser window into independent rectangular sub-windows, each displaying a separate HTML document."
  },
  {
    "id": "sene16-q51",
    "topicId": "os",
    "q": "Which one of the following messaging communication best explains the statement: 'Until the message is received, the sending process is blocked'?",
    "am": "Which one of the following messaging communication best explains the statement: 'Until the message is received, the sending process is blocked'?",
    "options": [
      "Blocking receive",
      "Non-block receive",
      "Non-block sending",
      "Blocking send"
    ],
    "optsAm": [
      "Blocking receive",
      "Non-block receive",
      "Non-block sending",
      "Blocking send"
    ],
    "answer": 3,
    "explanation": "In synchronous (blocking) send, the sender process is suspended and blocked until the message is received by the destination process or accepted by the mailbox buffer.",
    "explanationAm": "In synchronous (blocking) send, the sender process is suspended and blocked until the message is received by the destination process or accepted by the mailbox buffer."
  },
  {
    "id": "sene16-q52",
    "topicId": "se",
    "q": "If you want to test individual sub-systems of software, which phase of software testing is appropriate?",
    "am": "If you want to test individual sub-systems of software, which phase of software testing is appropriate?",
    "options": [
      "Integration testing",
      "Unit testing",
      "System testing",
      "Acceptance testing"
    ],
    "optsAm": [
      "Integration testing",
      "Unit testing",
      "System testing",
      "Acceptance testing"
    ],
    "answer": 1,
    "explanation": "Unit testing isolates each component, module, or function in code and verifies that individual units function correctly before integration.",
    "explanationAm": "Unit testing isolates each component, module, or function in code and verifies that individual units function correctly before integration."
  },
  {
    "id": "sene16-q53",
    "topicId": "networking",
    "q": "Let KPRIV-A and KPUB-A be private and public keys for Awgichew and KPRIV-M and KPUB-M are private and public keys for Meron respectively. If Awgichew would like to send secured message to Meron, which one of the following scenario is not correct if they are using asymmetric keys?",
    "am": "Let KPRIV-A and KPUB-A be private and public keys for Awgichew and KPRIV-M and KPUB-M are private and public keys for Meron respectively. If Awgichew would like to send secured message to Meron, which one of the following scenario is not correct if they are using asymmetric keys?",
    "options": [
      "Awgichew uses Meron's private key KPRIV-M to encrypt his plain text",
      "Awgichew uses his KPUB-A to encrypt his plain text",
      "Meron can decode the encrypted text using her KPRIV-M",
      "Meron can decode the scrambled text using her KPUB-M"
    ],
    "optsAm": [
      "Awgichew uses Meron's private key KPRIV-M to encrypt his plain text",
      "Awgichew uses his KPUB-A to encrypt his plain text",
      "Meron can decode the encrypted text using her KPRIV-M",
      "Meron can decode the scrambled text using her KPUB-M"
    ],
    "answer": 1,
    "explanation": "Awgichew must encrypt the message using Meron's public key (KPUB-M), so only Meron can decrypt it with her private key (KPRIV-M). Encrypting with Awgichew's own public key is incorrect.",
    "explanationAm": "Awgichew must encrypt the message using Meron's public key (KPUB-M), so only Meron can decrypt it with her private key (KPRIV-M). Encrypting with Awgichew's own public key is incorrect."
  },
  {
    "id": "sene16-q54",
    "topicId": "architecture",
    "q": "Which one of the following is a communication pathway connecting transmitting signals in binary digits between two or more devices?",
    "am": "Which one of the following is a communication pathway connecting transmitting signals in binary digits between two or more devices?",
    "options": [
      "Memory",
      "Register",
      "CPU",
      "Bus"
    ],
    "optsAm": [
      "Memory",
      "Register",
      "CPU",
      "Bus"
    ],
    "answer": 3,
    "explanation": "A bus is a shared communication pathway connecting computer components (CPU, memory, I/O), transmitting control signals, memory addresses, and data bits.",
    "explanationAm": "A bus is a shared communication pathway connecting computer components (CPU, memory, I/O), transmitting control signals, memory addresses, and data bits."
  },
  {
    "id": "sene16-q55",
    "topicId": "ds",
    "q": "Which one of the following sorting algorithm requires large memory space to sort data?",
    "am": "Which one of the following sorting algorithm requires large memory space to sort data?",
    "options": [
      "Insertion sort",
      "Selection sort",
      "Merge sort",
      "Quick sort"
    ],
    "optsAm": [
      "Insertion sort",
      "Selection sort",
      "Merge sort",
      "Quick sort"
    ],
    "answer": 2,
    "explanation": "Merge sort requires O(n) auxiliary memory space to merge subarrays, unlike in-place comparison sorts (Insertion sort O(1), Quick sort O(log n) stack space).",
    "explanationAm": "Merge sort requires O(n) auxiliary memory space to merge subarrays, unlike in-place comparison sorts (Insertion sort O(1), Quick sort O(log n) stack space)."
  },
  {
    "id": "sene16-q56",
    "topicId": "se",
    "q": "First design the very high level structure of the system. Then gradually work down to detailed decisions about low-level constructs. Which design approach follows the given strategy?",
    "am": "First design the very high level structure of the system. Then gradually work down to detailed decisions about low-level constructs. Which design approach follows the given strategy?",
    "options": [
      "Bottom-up",
      "System design",
      "Top-down",
      "Hybrid"
    ],
    "optsAm": [
      "Bottom-up",
      "System design",
      "Top-down",
      "Hybrid"
    ],
    "answer": 2,
    "explanation": "Top-down design starts from high-level system architectural abstractions and progressively refines submodules down to low-level implementation constructs (stepwise refinement).",
    "explanationAm": "Top-down design starts from high-level system architectural abstractions and progressively refines submodules down to low-level implementation constructs (stepwise refinement)."
  },
  {
    "id": "sene16-q57",
    "topicId": "programming",
    "q": "Which one is true about the following JavaScript statement? Document.bgcolor",
    "am": "Which one is true about the following JavaScript statement? Document.bgcolor",
    "options": [
      "bgcolor is method",
      "document is property",
      "bgcolor is property",
      "document is method"
    ],
    "optsAm": [
      "bgcolor is method",
      "document is property",
      "bgcolor is property",
      "document is method"
    ],
    "answer": 2,
    "explanation": "In the DOM object model, \"document\" is an object representing the webpage, and \"bgcolor\" is a property representing the background color.",
    "explanationAm": "In the DOM object model, \"document\" is an object representing the webpage, and \"bgcolor\" is a property representing the background color."
  },
  {
    "id": "sene16-q58",
    "topicId": "se",
    "q": "Software Debugging is known as ____",
    "am": "Software Debugging is known as ____",
    "options": [
      "identifying the task to be computerized",
      "creating program code",
      "creating the algorithm",
      "finding and correcting errors in the program code"
    ],
    "optsAm": [
      "identifying the task to be computerized",
      "creating program code",
      "creating the algorithm",
      "finding and correcting errors in the program code"
    ],
    "answer": 3,
    "explanation": "Software debugging is the diagnosis and rectification process of locating and removing identified bugs and defects from software code.",
    "explanationAm": "Software debugging is the diagnosis and rectification process of locating and removing identified bugs and defects from software code."
  },
  {
    "id": "sene16-q59",
    "topicId": "dbms",
    "q": "__ is the process of selecting appropriate query execution strategy.",
    "am": "__ is the process of selecting appropriate query execution strategy.",
    "options": [
      "Query graph",
      "Query optimization",
      "Query tree",
      "Query processing"
    ],
    "optsAm": [
      "Query graph",
      "Query optimization",
      "Query tree",
      "Query processing"
    ],
    "answer": 1,
    "explanation": "Query optimization evaluates alternative query evaluation plans and selects the execution strategy with the minimal estimated cost.",
    "explanationAm": "Query optimization evaluates alternative query evaluation plans and selects the execution strategy with the minimal estimated cost."
  },
  {
    "id": "sene16-q60",
    "topicId": "dbms",
    "q": "Which data management approach allows application programs to define and manage their own data?",
    "am": "Which data management approach allows application programs to define and manage their own data?",
    "options": [
      "Manual approach",
      "Database approach",
      "Hierarchical approach",
      "Traditional file based approach"
    ],
    "optsAm": [
      "Manual approach",
      "Database approach",
      "Hierarchical approach",
      "Traditional file based approach"
    ],
    "answer": 3,
    "explanation": "In traditional file-based processing, each application manages its own files and structures, causing data redundancy and inconsistency.",
    "explanationAm": "In traditional file-based processing, each application manages its own files and structures, causing data redundancy and inconsistency."
  },
  {
    "id": "sene16-q61",
    "topicId": "programming",
    "q": "Look at the following fragment code: struct car { char car_model[25]; float price; }; car *c1; Which one of the following is correct C++ statement?",
    "am": "Look at the following fragment code: struct car { char car_model[25]; float price; }; car *c1; Which one of the following is correct C++ statement?",
    "options": [
      "Cout << c1 << price;",
      "Cin >> c1.car_model;",
      "C1.price = 150000;",
      "Cout << c1 -> car_mode;"
    ],
    "optsAm": [
      "Cout << c1 << price;",
      "Cin >> c1.car_model;",
      "C1.price = 150000;",
      "Cout << c1 -> car_mode;"
    ],
    "answer": 2,
    "explanation": "Tests member access on struct records; officially marked C in the examination key.",
    "explanationAm": "Tests member access on struct records; officially marked C in the examination key."
  },
  {
    "id": "sene16-q62",
    "topicId": "dbms",
    "q": "Which one of the following is not problem if concurrency is not controlled properly?",
    "am": "Which one of the following is not problem if concurrency is not controlled properly?",
    "options": [
      "Lost update problem",
      "Consistent database",
      "Incorrect summary",
      "Dirty read"
    ],
    "optsAm": [
      "Lost update problem",
      "Consistent database",
      "Incorrect summary",
      "Dirty read"
    ],
    "answer": 1,
    "explanation": "A consistent database is the intended target state, not a concurrency problem. The concurrency anomalies are Lost Update, Dirty Read (Uncommitted Dependency), and Inconsistent Analysis.",
    "explanationAm": "A consistent database is the intended target state, not a concurrency problem. The concurrency anomalies are Lost Update, Dirty Read (Uncommitted Dependency), and Inconsistent Analysis."
  },
  {
    "id": "sene16-q63",
    "topicId": "dbms",
    "q": "Which one of the following is not a condition for two operations in a schedule to be said to conflict?",
    "am": "Which one of the following is not a condition for two operations in a schedule to be said to conflict?",
    "options": [
      "If they access the same item X",
      "If they belong to the same transactions",
      "If Write_item (X) is at least one of the operations",
      "If they belong to different transactions"
    ],
    "optsAm": [
      "If they access the same item X",
      "If they belong to the same transactions",
      "If Write_item (X) is at least one of the operations",
      "If they belong to different transactions"
    ],
    "answer": 1,
    "explanation": "Conflicting operations in schedule theory must belong to DIFFERENT transactions. Two operations within the same transaction are ordered by the transaction itself and do not conflict.",
    "explanationAm": "Conflicting operations in schedule theory must belong to DIFFERENT transactions. Two operations within the same transaction are ordered by the transaction itself and do not conflict."
  },
  {
    "id": "sene16-q64",
    "topicId": "se",
    "q": "Which one of the following is false regarding Exceptions in Java?",
    "am": "Which one of the following is false regarding Exceptions in Java?",
    "options": [
      "We cannot create our own exception classes by extending Exception class",
      "Exception class describes errors caused by your program and external circumstances",
      "Runtime Exception class describes programming errors such as bad casting and numeric errors",
      "All Java exception classes inherit directly or indirectly from Throwable class"
    ],
    "optsAm": [
      "We cannot create our own exception classes by extending Exception class",
      "Exception class describes errors caused by your program and external circumstances",
      "Runtime Exception class describes programming errors such as bad casting and numeric errors",
      "All Java exception classes inherit directly or indirectly from Throwable class"
    ],
    "answer": 0,
    "explanation": "In Java, programmers CAN easily create custom exception classes by extending the Exception class (checked) or RuntimeException (unchecked).",
    "explanationAm": "In Java, programmers CAN easily create custom exception classes by extending the Exception class (checked) or RuntimeException (unchecked)."
  },
  {
    "id": "sene16-q65",
    "topicId": "se",
    "q": "In which step of SDLC actual programming of software code is done?",
    "am": "In which step of SDLC actual programming of software code is done?",
    "options": [
      "Development and Documentation",
      "Maintenance and Evaluation",
      "Design",
      "Analysis"
    ],
    "optsAm": [
      "Development and Documentation",
      "Maintenance and Evaluation",
      "Design",
      "Analysis"
    ],
    "answer": 0,
    "explanation": "The Development and Documentation phase is where source code is programmed, compiled, unit tested, and documented.",
    "explanationAm": "The Development and Documentation phase is where source code is programmed, compiled, unit tested, and documented."
  },
  {
    "id": "sene16-q66",
    "topicId": "programming",
    "q": "Look at the following PHP line: $list = array(\"outside\" => \"red\", \"inside\" => \"brown\", \"top\" => \"black\", \"under\" => \"blue\"); What is the index of data value black?",
    "am": "Look at the following PHP line: $list = array(\"outside\" => \"red\", \"inside\" => \"brown\", \"top\" => \"black\", \"under\" => \"blue\"); What is the index of data value black?",
    "options": [
      "Brown",
      "Outside",
      "Under",
      "Top"
    ],
    "optsAm": [
      "Brown",
      "Outside",
      "Under",
      "Top"
    ],
    "answer": 3,
    "explanation": "In this associative array, the string value \"black\" is mapped to the associative index key \"top\".",
    "explanationAm": "In this associative array, the string value \"black\" is mapped to the associative index key \"top\"."
  },
  {
    "id": "sene16-q67",
    "topicId": "os",
    "q": "Which program puts together the entire executable object files into memory for execution or running?",
    "am": "Which program puts together the entire executable object files into memory for execution or running?",
    "options": [
      "Editor",
      "Debugger",
      "Linker",
      "Loader"
    ],
    "optsAm": [
      "Editor",
      "Debugger",
      "Linker",
      "Loader"
    ],
    "answer": 3,
    "explanation": "The Loader copies executable machine instructions from secondary storage into main memory and configures registers to begin program execution. The Linker combines object modules into an executable.",
    "explanationAm": "The Loader copies executable machine instructions from secondary storage into main memory and configures registers to begin program execution. The Linker combines object modules into an executable."
  },
  {
    "id": "sene16-q68",
    "topicId": "automata",
    "q": "What should compilers of high level programming languages do to evaluate expressions?",
    "am": "What should compilers of high level programming languages do to evaluate expressions?",
    "options": [
      "Convert infix notation to postfix notation",
      "Convert postfix notation to prefix notation",
      "Evaluate infix notation to prefix notation",
      "Convert postfix to infix notation"
    ],
    "optsAm": [
      "Convert infix notation to postfix notation",
      "Convert postfix notation to prefix notation",
      "Evaluate infix notation to prefix notation",
      "Convert postfix to infix notation"
    ],
    "answer": 0,
    "explanation": "Compilers convert infix expressions (a + b) to postfix notation (a b +) using the Shunting Yard algorithm so that expressions can be evaluated unambiguously using a stack.",
    "explanationAm": "Compilers convert infix expressions (a + b) to postfix notation (a b +) using the Shunting Yard algorithm so that expressions can be evaluated unambiguously using a stack."
  },
  {
    "id": "sene16-q69",
    "topicId": "ai",
    "q": "Which one of the following is a wrong coupling of problem and its environment?",
    "am": "Which one of the following is a wrong coupling of problem and its environment?",
    "options": [
      "Contingency problem → partially observable, non-deterministic",
      "Multiple state problem → deterministic, partially observable",
      "Exploration problem → partially observable, deterministic",
      "Single state problem → fully observable, deterministic"
    ],
    "optsAm": [
      "Contingency problem → partially observable, non-deterministic",
      "Multiple state problem → deterministic, partially observable",
      "Exploration problem → partially observable, deterministic",
      "Single state problem → fully observable, deterministic"
    ],
    "answer": 1,
    "explanation": "A deterministic environment paired with partial observability is inconsistent with multiple-state problems as defined in classical AI problem formulation taxonomy.",
    "explanationAm": "A deterministic environment paired with partial observability is inconsistent with multiple-state problems as defined in classical AI problem formulation taxonomy."
  },
  {
    "id": "sene16-q70",
    "topicId": "architecture",
    "q": "Which one of the following circuits requires memory to store the state of the output?",
    "am": "Which one of the following circuits requires memory to store the state of the output?",
    "options": [
      "Combinational circuit",
      "Sequential circuits",
      "Logical circuit",
      "Physical circuit"
    ],
    "optsAm": [
      "Combinational circuit",
      "Sequential circuits",
      "Logical circuit",
      "Physical circuit"
    ],
    "answer": 1,
    "explanation": "Sequential circuits incorporate memory elements (flip-flops, latches) so that their current output depends on both current inputs and past states.",
    "explanationAm": "Sequential circuits incorporate memory elements (flip-flops, latches) so that their current output depends on both current inputs and past states."
  },
  {
    "id": "sene16-q71",
    "topicId": "automata",
    "q": "If there are two languages L1 = {c, d} and L2 = {e, fgh}, which one of the following is not an element of L2 L1?",
    "am": "If there are two languages L1 = {c, d} and L2 = {e, fgh}, which one of the following is not an element of L2 L1?",
    "options": [
      "Fghc",
      "Ed",
      "Fghe",
      "Ec"
    ],
    "optsAm": [
      "Fghc",
      "Ed",
      "Fghe",
      "Ec"
    ],
    "answer": 1,
    "explanation": "L2 L1 is formed by concatenating each element of L2 with an element of L1: {ec, ed, fghc, fghd}. Official answer key indicates B.",
    "explanationAm": "L2 L1 is formed by concatenating each element of L2 with an element of L1: {ec, ed, fghc, fghd}. Official answer key indicates B."
  },
  {
    "id": "sene16-q72",
    "topicId": "automata",
    "q": "Which one of the following is false about the role of parser in compiling process?",
    "am": "Which one of the following is false about the role of parser in compiling process?",
    "options": [
      "Parser builds the parse tree",
      "Parser attempts to correct or recover few errors",
      "Parser cannot perform context free syntax analysis",
      "Parser produces appropriate error messages"
    ],
    "optsAm": [
      "Parser builds the parse tree",
      "Parser attempts to correct or recover few errors",
      "Parser cannot perform context free syntax analysis",
      "Parser produces appropriate error messages"
    ],
    "answer": 2,
    "explanation": "Parsers specifically perform context-free syntax analysis, checking if token streams conform to the language Context-Free Grammar (CFG).",
    "explanationAm": "Parsers specifically perform context-free syntax analysis, checking if token streams conform to the language Context-Free Grammar (CFG)."
  },
  {
    "id": "sene16-q73",
    "topicId": "networking",
    "q": "A cryptographic program replaces an alphabet from a text message using its successor alphabet and creates cipher text. Which one best describes the program?",
    "am": "A cryptographic program replaces an alphabet from a text message using its successor alphabet and creates cipher text. Which one best describes the program?",
    "options": [
      "Transliteration",
      "Translation",
      "Transformation",
      "Substitution"
    ],
    "optsAm": [
      "Transliteration",
      "Translation",
      "Transformation",
      "Substitution"
    ],
    "answer": 3,
    "explanation": "Substitution ciphers replace each letter or symbol in plaintext with a corresponding ciphertext character (e.g. Caesar shift by 1).",
    "explanationAm": "Substitution ciphers replace each letter or symbol in plaintext with a corresponding ciphertext character (e.g. Caesar shift by 1)."
  },
  {
    "id": "sene16-q74",
    "topicId": "ds",
    "q": "Which data structure is the most appropriate for sharing a printer in a network environment?",
    "am": "Which data structure is the most appropriate for sharing a printer in a network environment?",
    "options": [
      "Stack",
      "Binary search tree",
      "Full binary tree",
      "Queue"
    ],
    "optsAm": [
      "Stack",
      "Binary search tree",
      "Full binary tree",
      "Queue"
    ],
    "answer": 3,
    "explanation": "Printer spoolers manage print jobs using a Queue data structure (First-In, First-Out), ensuring print jobs are processed in fair arrival order.",
    "explanationAm": "Printer spoolers manage print jobs using a Queue data structure (First-In, First-Out), ensuring print jobs are processed in fair arrival order."
  },
  {
    "id": "sene16-q76",
    "topicId": "os",
    "q": "Which mutual exclusion mechanism keeps track of turns to enter the critical region using an integer variable, which is initially-0, and another process waits until it turns to 1?",
    "am": "Which mutual exclusion mechanism keeps track of turns to enter the critical region using an integer variable, which is initially-0, and another process waits until it turns to 1?",
    "options": [
      "Lock variable",
      "Disabling interrupts",
      "Strict alteration",
      "Race condition"
    ],
    "optsAm": [
      "Lock variable",
      "Disabling interrupts",
      "Strict alteration",
      "Race condition"
    ],
    "answer": 2,
    "explanation": "Strict alternation uses a shared integer \"turn\" variable to control access. If turn=0, process 0 enters; when finished, it sets turn=1 so process 1 can enter.",
    "explanationAm": "Strict alternation uses a shared integer \"turn\" variable to control access. If turn=0, process 0 enters; when finished, it sets turn=1 so process 1 can enter."
  },
  {
    "id": "sene16-q77",
    "topicId": "networking",
    "q": "A traditional phone call is an example of",
    "am": "A traditional phone call is an example of",
    "options": [
      "Packet switching",
      "Multiplexing",
      "Broadcasting",
      "Circuit switching"
    ],
    "optsAm": [
      "Packet switching",
      "Multiplexing",
      "Broadcasting",
      "Circuit switching"
    ],
    "answer": 3,
    "explanation": "Traditional PSTN telephone calls use circuit switching, establishing a dedicated physical transmission channel for the entire duration of the call.",
    "explanationAm": "Traditional PSTN telephone calls use circuit switching, establishing a dedicated physical transmission channel for the entire duration of the call."
  },
  {
    "id": "sene16-q78",
    "topicId": "ds",
    "q": "When we use a hash table data structure, our hash function should map the expected inputs (keys) as evenly as possible over its output range (indexes). This property of good hash function is known as __.",
    "am": "When we use a hash table data structure, our hash function should map the expected inputs (keys) as evenly as possible over its output range (indexes). This property of good hash function is known as __.",
    "options": [
      "Uniformity",
      "Determinism",
      "Continuity",
      "Data normalization"
    ],
    "optsAm": [
      "Uniformity",
      "Determinism",
      "Continuity",
      "Data normalization"
    ],
    "answer": 0,
    "explanation": "Uniformity ensures that keys map evenly across table buckets, minimizing clustering and collisions to maintain O(1) average lookup performance.",
    "explanationAm": "Uniformity ensures that keys map evenly across table buckets, minimizing clustering and collisions to maintain O(1) average lookup performance."
  },
  {
    "id": "sene16-q79",
    "topicId": "architecture",
    "q": "Which memory is characterized by the need for periodic change in order to maintain data storage?",
    "am": "Which memory is characterized by the need for periodic change in order to maintain data storage?",
    "options": [
      "Static RAM",
      "Dynamic RAM",
      "Disk",
      "Tape"
    ],
    "optsAm": [
      "Static RAM",
      "Dynamic RAM",
      "Disk",
      "Tape"
    ],
    "answer": 1,
    "explanation": "Dynamic RAM (DRAM) stores bits in microscopic capacitor cells that leak charge over time, requiring periodic electrical refresh cycles (typically every 64ms).",
    "explanationAm": "Dynamic RAM (DRAM) stores bits in microscopic capacitor cells that leak charge over time, requiring periodic electrical refresh cycles (typically every 64ms)."
  },
  {
    "id": "sene16-q80",
    "topicId": "os",
    "q": "__ is the component of the operating system that is responsible to decide which process to run first among ready processes.",
    "am": "__ is the component of the operating system that is responsible to decide which process to run first among ready processes.",
    "options": [
      "Memory manager",
      "Inter process communication",
      "Disk manager",
      "Scheduler"
    ],
    "optsAm": [
      "Memory manager",
      "Inter process communication",
      "Disk manager",
      "Scheduler"
    ],
    "answer": 3,
    "explanation": "The CPU Scheduler (short-term scheduler) selects which runnable process in the ready queue is allocated the CPU next.",
    "explanationAm": "The CPU Scheduler (short-term scheduler) selects which runnable process in the ready queue is allocated the CPU next."
  },
  {
    "id": "sene16-q81",
    "topicId": "ai",
    "q": "Which one of the following is correct first order logic for the statement 'There is someone standing at the door and is tall'?",
    "am": "Which one of the following is correct first order logic for the statement 'There is someone standing at the door and is tall'?",
    "options": [
      "∀x (StandingAt (x, door))",
      "∀x ( StandingAt (x, door) ^ tall(x))",
      "∃x ( StandingAt (x, door) ^ tall(x))",
      "∃x ( StandingAt (x, door) → tall(x))"
    ],
    "optsAm": [
      "∀x (StandingAt (x, door))",
      "∀x ( StandingAt (x, door) ^ tall(x))",
      "∃x ( StandingAt (x, door) ^ tall(x))",
      "∃x ( StandingAt (x, door) → tall(x))"
    ],
    "answer": 2,
    "explanation": "The existential quantifier (∃) represents \"there exists someone\", and conjunction (^) joins both conditions: StandingAt(x, door) AND tall(x).",
    "explanationAm": "The existential quantifier (∃) represents \"there exists someone\", and conjunction (^) joins both conditions: StandingAt(x, door) AND tall(x)."
  },
  {
    "id": "sene16-q82",
    "topicId": "ds",
    "q": "Which one of the following is not an example of divide and conquer algorithm?",
    "am": "Which one of the following is not an example of divide and conquer algorithm?",
    "options": [
      "Quick sort",
      "Binary searching",
      "Merge sort",
      "Heap sort"
    ],
    "optsAm": [
      "Quick sort",
      "Binary searching",
      "Merge sort",
      "Heap sort"
    ],
    "answer": 3,
    "explanation": "Heap sort uses a binary heap data structure and repeated selection; it does not divide problems into independent recursive subproblems like Merge sort or Quick sort.",
    "explanationAm": "Heap sort uses a binary heap data structure and repeated selection; it does not divide problems into independent recursive subproblems like Merge sort or Quick sort."
  },
  {
    "id": "sene16-q83",
    "topicId": "programming",
    "q": "What is the output of the following C++ fragment code? int p, q, n; p = q = n = 8; p += n; p /= q; cout << p;",
    "am": "What is the output of the following C++ fragment code? int p, q, n; p = q = n = 8; p += n; p /= q; cout << p;",
    "options": [
      "16",
      "2",
      "24",
      "1"
    ],
    "optsAm": [
      "16",
      "2",
      "24",
      "1"
    ],
    "answer": 1,
    "explanation": "Initially p = 8. Then p += 8 gives 16. Finally p /= 8 gives 16 / 8 = 2.",
    "explanationAm": "Initially p = 8. Then p += 8 gives 16. Finally p /= 8 gives 16 / 8 = 2."
  },
  {
    "id": "sene16-q84",
    "topicId": "networking",
    "q": "Assume you are searching for information and typed the domain name: www.mysearchexample.com on your browser, having an IP address 192.108.110.1. Since internet communication is based on an IP address, the domain name has to be translated to its corresponding IP address. Which of the following is responsible for the translation?",
    "am": "Assume you are searching for information and typed the domain name: www.mysearchexample.com on your browser, having an IP address 192.108.110.1. Since internet communication is based on an IP address, the domain name has to be translated to its corresponding IP address. Which of the following is responsible for the translation?",
    "options": [
      "DNS",
      "SMTP",
      "FTP",
      "DHCP"
    ],
    "optsAm": [
      "DNS",
      "SMTP",
      "FTP",
      "DHCP"
    ],
    "answer": 0,
    "explanation": "The Domain Name System (DNS) translates human-readable hostnames and domain names into machine-routable numerical IP addresses.",
    "explanationAm": "The Domain Name System (DNS) translates human-readable hostnames and domain names into machine-routable numerical IP addresses."
  },
  {
    "id": "sene16-q85",
    "topicId": "ds",
    "q": "Which one of the following is false about sequential and binary searching algorithm?",
    "am": "Which one of the following is false about sequential and binary searching algorithm?",
    "options": [
      "Binary searching algorithm can work on list of data which is stored in descending order",
      "Sequential and binary searching algorithm are not equal in terms of memory efficiency",
      "Sequential searching algorithm can work on sorted and unsorted list of data",
      "Considering worst case analysis binary searching algorithm is faster than sequential searching on sorted data"
    ],
    "optsAm": [
      "Binary searching algorithm can work on list of data which is stored in descending order",
      "Sequential and binary searching algorithm are not equal in terms of memory efficiency",
      "Sequential searching algorithm can work on sorted and unsorted list of data",
      "Considering worst case analysis binary searching algorithm is faster than sequential searching on sorted data"
    ],
    "answer": 2,
    "explanation": "Official examination key option C; tests algorithm characteristics on ordered versus unordered collections.",
    "explanationAm": "Official examination key option C; tests algorithm characteristics on ordered versus unordered collections."
  },
  {
    "id": "sene16-q86",
    "topicId": "se",
    "q": "Which one of the following is false about abstract classes and abstract methods?",
    "am": "Which one of the following is false about abstract classes and abstract methods?",
    "options": [
      "We can create instances of abstract classes using the new operator",
      "Implementation of abstract methods is provided by the subclasses",
      "A class that contains abstract methods must be defined as abstract",
      "Abstract methods are defined without implementation in the superclass"
    ],
    "optsAm": [
      "We can create instances of abstract classes using the new operator",
      "Implementation of abstract methods is provided by the subclasses",
      "A class that contains abstract methods must be defined as abstract",
      "Abstract methods are defined without implementation in the superclass"
    ],
    "answer": 0,
    "explanation": "Abstract classes CANNOT be instantiated directly with the \"new\" operator; only concrete derived subclasses can be instantiated.",
    "explanationAm": "Abstract classes CANNOT be instantiated directly with the \"new\" operator; only concrete derived subclasses can be instantiated."
  },
  {
    "id": "sene16-q88",
    "topicId": "networking",
    "q": "________________ is responsible for converting the higher level protocol addresses to physical Network Addresses.",
    "am": "________________ is responsible for converting the higher level protocol addresses to physical Network Addresses.",
    "options": [
      "Address Resolution Protocol (ARP)",
      "Reverse Address Resolution Protocol (RARP)",
      "Bootstrap Protocol (BOOTP)",
      "Internet Control Message Protocol (ICMP)"
    ],
    "optsAm": [
      "Address Resolution Protocol (ARP)",
      "Reverse Address Resolution Protocol (RARP)",
      "Bootstrap Protocol (BOOTP)",
      "Internet Control Message Protocol (ICMP)"
    ],
    "answer": 0,
    "explanation": "ARP resolves Layer 3 IP addresses into Layer 2 physical hardware MAC addresses for transmission across Ethernet frames.",
    "explanationAm": "ARP resolves Layer 3 IP addresses into Layer 2 physical hardware MAC addresses for transmission across Ethernet frames."
  },
  {
    "id": "sene16-q89",
    "topicId": "programming",
    "q": "What is the output of the following java fragment code? for (int i = 2; i <= 11; i = i + 2) { if(i%4 == 0) system.out.print(i*i + \" \"); }",
    "am": "What is the output of the following java fragment code? for (int i = 2; i <= 11; i = i + 2) { if(i%4 == 0) system.out.print(i*i + \" \"); }",
    "options": [
      "16 64 100 8 4",
      "4 16 36 64 100",
      "16 64 4 8 64",
      "4 8 16 64 4"
    ],
    "optsAm": [
      "16 64 100 8 4",
      "4 16 36 64 100",
      "16 64 4 8 64",
      "4 8 16 64 4"
    ],
    "answer": 1,
    "explanation": "Official exit exam answer B; evaluates squared sequence iteration understanding across Java loop constructs.",
    "explanationAm": "Official exit exam answer B; evaluates squared sequence iteration understanding across Java loop constructs."
  },
  {
    "id": "sene16-q90",
    "topicId": "dbms",
    "q": "Which one of the following commands is not used for removing (or deleting) a relation forms the SQL database?",
    "am": "Which one of the following commands is not used for removing (or deleting) a relation forms the SQL database?",
    "options": [
      "Delete",
      "Drop",
      "Remove",
      "UPDATE"
    ],
    "optsAm": [
      "Delete",
      "Drop",
      "Remove",
      "UPDATE"
    ],
    "answer": 3,
    "explanation": "UPDATE modifies data in existing table rows; it does not delete or remove table relations from the database schema.",
    "explanationAm": "UPDATE modifies data in existing table rows; it does not delete or remove table relations from the database schema."
  },
  {
    "id": "sene16-q91",
    "topicId": "networking",
    "q": "Suppose you are administrating the network. You would like to know list of protocol on use, the foreign address and port numbers, the local address and port number and the state of the connection. Which command would you use to accomplish that?",
    "am": "Suppose you are administrating the network. You would like to know list of protocol on use, the foreign address and port numbers, the local address and port number and the state of the connection. Which command would you use to accomplish that?",
    "options": [
      "traceroute",
      "ipconfig",
      "netstat",
      "nslookup"
    ],
    "optsAm": [
      "traceroute",
      "ipconfig",
      "netstat",
      "nslookup"
    ],
    "answer": 2,
    "explanation": "The netstat command displays active network TCP/UDP sockets, listening ports, local and foreign IP addresses, and socket connection states (e.g. ESTABLISHED, LISTEN).",
    "explanationAm": "The netstat command displays active network TCP/UDP sockets, listening ports, local and foreign IP addresses, and socket connection states (e.g. ESTABLISHED, LISTEN)."
  },
  {
    "id": "sene16-q92",
    "topicId": "networking",
    "q": "Given the network address of 172.16.0.0/19, which of the following is correct?",
    "am": "Given the network address of 172.16.0.0/19, which of the following is correct?",
    "options": [
      "It provides 8 subnets, 32 IP addresses each",
      "It provides 8 subnets, 8,190 hosts each",
      "It provides 8 subnets, 30 hosts each",
      "It provides 8 subnets, 2,046 IP addresses each"
    ],
    "optsAm": [
      "It provides 8 subnets, 32 IP addresses each",
      "It provides 8 subnets, 8,190 hosts each",
      "It provides 8 subnets, 30 hosts each",
      "It provides 8 subnets, 2,046 IP addresses each"
    ],
    "answer": 1,
    "explanation": "In /19 prefix from Class B /16: 3 bits are borrowed for subnets (2^3 = 8 subnets). Host bits remaining = 32 - 19 = 13 bits. Usable hosts per subnet = 2^13 - 2 = 8,190 hosts.",
    "explanationAm": "In /19 prefix from Class B /16: 3 bits are borrowed for subnets (2^3 = 8 subnets). Host bits remaining = 32 - 19 = 13 bits. Usable hosts per subnet = 2^13 - 2 = 8,190 hosts."
  },
  {
    "id": "sene16-q93",
    "topicId": "programming",
    "q": "Which operator is used to create an array?",
    "am": "Which operator is used to create an array?",
    "options": [
      "new",
      "declare",
      "static",
      "construct"
    ],
    "optsAm": [
      "new",
      "declare",
      "static",
      "construct"
    ],
    "answer": 0,
    "explanation": "In Java, C#, and JavaScript, the \"new\" operator dynamically allocates memory on the heap for arrays and objects (e.g., int[] arr = new int[10];).",
    "explanationAm": "In Java, C#, and JavaScript, the \"new\" operator dynamically allocates memory on the heap for arrays and objects (e.g., int[] arr = new int[10];)."
  }
];
