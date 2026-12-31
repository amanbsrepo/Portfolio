// All text, links and numbers on the site live here.
// After editing, run: node build.mjs

export const site = {
  url: 'https://amanbport.vercel.app',
  name: 'Aman B',
  role: 'Generative AI Engineer',
  title: 'Aman B, Generative AI Engineer',
  description:
    'Aman B is a 2026 computer science graduate who builds LLM applications in Python and JavaScript: RAG agents, LangGraph workflows and an MCP server, each with published test results.',
  email: 'amanb.csit@gmail.com',
  github: 'https://github.com/amanbsrepo',
  linkedin: 'https://www.linkedin.com/in/aman-b-383b31220/',
  resume: 'resume/Aman_B_Resume.pdf',
};

export const hero = {
  greeting: "Hi, I'm Aman.",
  intro:
    'I build AI applications that show where their answers come from: agents that search, use tools, and check their own work before you read it.',
  status: '2026 graduate, open to full-time roles and freelance projects, in India or remote.',
};

export const about = {
  heading: 'I like the part after the demo works.',
  paragraphs: [
    'Getting a language model to answer is quick. Finding out when it is wrong, and stopping that answer from reaching someone, is the work I enjoy.',
    'I finished my B.Tech in Computer Science at JUET, Guna in May 2026 and spent two months as an AI/ML trainee intern on a healthcare voice assistant. I have also built three AI applications and taken each one to a public demo.',
    'My habit is simple: write test questions, keep some aside until the end, and publish the score with the failures. My first RAG agent lost to a plain baseline. Reading its mistakes one by one is how it got better.',
  ],
  goal: 'I am looking for a first full-time role in Generative AI, agents or LLM applications, on a team that cares whether the answer is right. I am also keen to take on freelance work, such as RAG chatbots, AI agents and LLM features for an existing product.',
};

// score rows: got = filled dots, of = all dots
export const projects = [
  {
    id: 'self-healing-rag',
    theme: 'deep',
    name: 'Self-Healing Agentic RAG',
    line: 'A document agent that searches again when its own answer lacks evidence.',
    problem:
      'A simple RAG system searches once and answers once. It misses half of a two-part question, and nobody checks whether the document supports the answer.',
    approach:
      'I split the job into four steps in LangGraph. Code rejects any quote that is not in the source, then the model judges whether the quotes support each claim. Rejected claims become the next search.',
    features: [
      'Hybrid search that combines BM25 keywords with FAISS vectors',
      'An exact quote behind every claim',
      'Caps on time, searches and model calls for each question',
      'Runs on OpenRouter or a free local model through Ollama',
    ],
    stack: ['Python', 'LangGraph', 'FAISS', 'BM25', 'FastAPI', 'Streamlit', 'Docker'],
    flow: {
      steps: [
        ['Plan', 'Split the question into parts'],
        ['Research', 'Search with BM25 and FAISS'],
        ['Answer', 'Short claims, each with a quote'],
        ['Verify', 'Check quotes, then meaning'],
      ],
      loop: { from: 4, to: 2, label: 'Gap found: search again' },
    },
    scores: {
      title: 'Correct answers on 20 held-out questions',
      rows: [
        { label: 'This agent', got: 17, of: 20, main: true },
        { label: 'Single-pass RAG', got: 15, of: 20 },
      ],
      note: 'Same local model (qwen3:8b) and documents, run once after all changes were final.',
    },
    challenge:
      'The first version scored 26 of 40 on development questions, below the simple baseline. Studying the errors led to better prompts, a guaranteed first search and more reliable quote matching. The same set then scored 35 of 40.',
    limits:
      'It is slower: about 42 seconds per question against 5 for the baseline. In one held-out test it invented a founding year and its own check accepted it. The test set is small and uses made-up documents.',
    shots: [{ img: 'rag', w: 1131, h: 852, label: 'Answer', alt: 'The app answering a two-part question about a Starter plan, marked Verified, with a source quote under each claim.' }],
    repo: 'https://github.com/amanbsrepo/Self-Healing-RAG',
    demo: 'https://self-healing-agentic-rag.streamlit.app',
    demoNote: 'Free model with a few questions a day. If the demo is asleep, wake it with the button on the page.',
  },
  {
    id: 'ai-voice-recruiter',
    theme: 'mist',
    name: 'AI Voice Recruiter',
    line: 'An interview platform where every line of the report quotes the candidate.',
    problem:
      'First-round interviews take a lot of recruiter time. Many AI screening tools reply with a score that nobody can check.',
    approach:
      'A LangGraph.js supervisor runs a job worker and a resume worker, then a planner drafts questions the recruiter can edit. After the interview, an observation with no matching quote is rejected. The recruiter makes the decision, not the AI.',
    features: [
      'Resume match that lists each skill it counted',
      'Voice calls through Vapi, with callbacks signed by HMAC',
      "Row-level security in PostgreSQL that keeps recruiters' data apart",
      'Review that pauses, and continues after a server restart',
    ],
    stack: ['Next.js', 'React', 'LangGraph.js', 'LangChain.js', 'Zod', 'Vapi', 'Supabase', 'PostgreSQL'],
    flow: {
      steps: [
        ['Read', 'Job and resume workers'],
        ['Plan', 'Draft the questions'],
        ['Interview', 'Recruiter edits, candidate answers'],
        ['Observe', 'Match each note to a quote'],
        ['Review', 'Recruiter approves'],
      ],
      loop: { from: 5, to: 4, label: 'Revise the draft' },
    },
    scores: {
      title: 'Bad output that got past the checks',
      rows: [
        { label: 'Unsupported report claims, before', got: 3, of: 3, bad: true },
        { label: 'Unsupported report claims, now', got: 0, of: 3, main: true },
        { label: 'Personal details sent to a prompt, before', got: 4, of: 4, bad: true },
        { label: 'Personal details sent to a prompt, now', got: 0, of: 4, main: true },
      ],
      note: 'From a 34-case safety evaluation with fixed model replies. It tests the checks, not live model quality.',
    },
    challenge:
      'Stricter checks had a cost. They now reject two unsafe question plans completely, so expected topic coverage fell from 8 of 9 to 5 of 9. I kept the checks and published both numbers.',
    limits:
      'The AI voice call works in local development only. The live site has a demo with typed or spoken answers and template questions, plus a Google sign-in version with AI-written questions.',
    shots: [
      { img: 'recruiter-questions', w: 1250, h: 878, label: 'Questions', alt: 'Three editable interview questions, each labelled by difficulty.' },
      { img: 'recruiter-match', w: 1250, h: 878, label: 'Resume match', alt: 'A 70 percent resume match listing seven skills found and three missing.' },
      { img: 'recruiter-interview', w: 1251, h: 879, label: 'Interview', alt: 'A candidate typing an answer to an interview question.' },
      { img: 'recruiter-report', w: 1251, h: 878, label: 'Report', alt: 'Interview observations, each with the turn number and the words of the candidate.' },
    ],
    shotNote: 'Real screens from the demo, with sample data.',
    repo: 'https://github.com/amanbsrepo/Ai-Voice-Recruiter',
    demo: 'https://ai-voice-recruiter-nine.vercel.app',
    demoNote: 'Choose "Sign in as demo recruiter". No account needed.',
  },
  {
    id: 'stock-price-lab',
    theme: 'sand',
    name: 'Stock Price Lab',
    line: 'A stock agent with its own MCP server, and code that checks every number.',
    problem:
      'Ask a language model for a stock price and it may invent one. Prices change every day, so memory is the wrong place to look.',
    approach:
      'The model reads the question and picks from six tools on an MCP server I wrote. Code gets the prices and does the maths. A checker then compares each number in the draft with the tool results.',
    features: [
      'Six MCP tools that other MCP apps can use too',
      'One rewrite after a failed check, then the answer is withheld',
      'Ridge forecast up to 10 sessions, compared with a no-change guess',
      'Declines to give buy or sell advice',
    ],
    stack: ['Python', 'LangGraph', 'MCP', 'scikit-learn', 'pandas', 'yfinance', 'Streamlit', 'Plotly'],
    flow: {
      steps: [
        ['Think', 'Model picks a tool'],
        ['Use tools', 'MCP server gets prices'],
        ['Check', 'Compare every number'],
        ['Answer', 'Shown with its data'],
      ],
      loop: { from: 3, to: 1, label: 'Problem found: rewrite once' },
    },
    scores: {
      title: 'Correct answers on 16 held-out questions',
      rows: [{ label: 'First run, qwen3:8b on a laptop', got: 15, of: 16, main: true }],
      note: 'A second model, NVIDIA Nemotron, scored 34 of 40 on the full question set. Test prices are made up, so memory cannot help.',
    },
    challenge:
      "Asked for Tesla's price in one year, the first version ran a 5-session forecast and called it a one-year forecast. The agent now rejects tool inputs that do not exist.",
    limits:
      'The check proves that a number came from a tool, not that it describes the right stock or date. The forecast often does no better than guessing the price stays the same, and the agent says so. This is a learning project, not financial advice.',
    shots: [{ img: 'stock', w: 1023, h: 1074, label: 'Ask AI', alt: 'The agent comparing Reliance and TCS over a year, marked as checked against the data, with the tool it used.' }],
    repo: 'https://github.com/amanbsrepo/stock-price-lab',
    demo: 'https://stock-price-lab-fodmqmhuyzsh7utaaxxg7w.streamlit.app/',
    demoNote: 'Free model with a daily limit. If the demo is asleep, wake it with the button on the page.',
  },
];

const RAG = 'self-healing-rag';
const REC = 'ai-voice-recruiter';
const STO = 'stock-price-lab';

export const skills = {
  heading: 'What I work with, and where I used it',
  groups: [
    ['Agents and orchestration', 'LangGraph, LangChain, tool calling, Model Context Protocol (MCP), human review steps', [RAG, REC, STO]],
    ['Retrieval', 'RAG, FAISS, BM25, embeddings, vector and hybrid search, reranking', [RAG]],
    ['LLM evaluation', 'Held-out question sets, baselines, quote and number checks, prompt engineering', [RAG, REC, STO]],
    ['Models and voice', 'OpenAI-compatible APIs, OpenRouter, Ollama, Vapi, speech-to-text, text-to-speech', [RAG, REC, STO]],
    ['Machine learning', 'scikit-learn, TensorFlow/Keras (LSTM), pandas, NumPy, time-series backtesting', [STO]],
    ['Backend and data', 'FastAPI, REST APIs, Node.js, PostgreSQL, Supabase', [RAG, REC]],
    ['Web', 'Next.js, React, Streamlit', [RAG, REC, STO]],
    ['Tools', 'Git, GitHub Actions, Docker, Pytest, Vercel', [RAG, REC, STO]],
    ['Languages', 'Python, JavaScript, SQL, Java', [RAG, REC, STO]],
  ],
};
export const shortNames = { [RAG]: 'Agentic RAG', [REC]: 'Voice Recruiter', [STO]: 'Stock Lab' };

export const background = {
  heading: 'Experience and education',
  jobs: [
    {
      title: 'AI/ML Trainee Intern',
      org: 'Edulite Solutions',
      dates: 'Apr 2026 to Jun 2026',
      points: [
        'Contributed to a healthcare voice and chat assistant that books, reschedules and cancels doctor appointments.',
        'Worked on intent recognition and conversation flows that turn patient requests into API calls.',
        'Helped connect voice calling and speech processing to backend services, and tested edge cases with the team.',
      ],
      link: ['Verify internship certificate', 'https://www.edulitesolutions.tech/verify/DQ3ZXHM'],
    },
  ],
  education: {
    title: 'B.Tech, Computer Science and Engineering',
    org: 'Jaypee University of Engineering and Technology, Guna',
    dates: 'Aug 2022 to May 2026',
  },
  // Add a certificate here only when it has a PDF or a verify link.
  certificates: [
    ['Python (Basic)', 'HackerRank', 'Nov 2025', 'https://www.hackerrank.com/certificates/930f6b5f0ee5'],
    ['Java (Basic)', 'HackerRank', 'Nov 2025', 'https://www.hackerrank.com/certificates/63cf35b17c49'],
    ['Java Developer', 'Infosys Springboard', 'Mar 2026', 'certificates/infosys-springboard/java-developer-certification.pdf'],
    ['React Web Developer', 'Infosys Springboard', 'Nov 2025', 'certificates/infosys-springboard/react-web-developer-certification.pdf'],
  ],
};

export const contact = {
  heading: "Let's build something people can trust.",
  text: 'Hiring for a GenAI role, or have a freelance project in mind? Tell me what you want to build. Email is the fastest way to reach me.',
};
