import React, { useEffect, useState } from 'react';
import { Link, useSearchParams } from 'react-router-dom';
import { motion, AnimatePresence } from 'framer-motion';

/* ---- Animation variants ---- */
const fadeInUp = {
  initial: { opacity: 0, y: 40 },
  whileInView: { opacity: 1, y: 0 },
  viewport: { once: true, margin: '-50px' },
  transition: { duration: 0.6, ease: 'easeOut' },
};

const staggerContainer = {
  hidden: { opacity: 0 },
  show: {
    opacity: 1,
    transition: { staggerChildren: 0.1 },
  },
};

const staggerItem = {
  hidden: { opacity: 0, y: 28 },
  show: { opacity: 1, y: 0, transition: { duration: 0.5, ease: 'easeOut' } },
};

/* ---- Per-course data ---- */
const coursesData = {
  chatgpt: {
    title: 'ChatGPT Course for Professionals in Vadodara',
    name: 'ChatGPT',
    tagLine: 'Master AI-powered productivity for workplace excellence.',
    lead: "Learn to use the world's most widely used AI tool the right way — not by guessing, but with the CREATE framework. Every session is built around the tasks professionals do every day: emails, reports, data, content, and workflows. Complete it in a single day and leave with an AI-powered professional toolkit.",
    tag: 'Course 01',
    day: 'Day 1',
    hours: '2.5 Hours',
    level: 'Beginner',
    sessions: '6',
    tools: 'ChatGPT (GPT-4o), Custom GPTs, Google Docs',
    colorBg: '#efeadc',
    what: 'ChatGPT is an AI-powered conversational tool built by OpenAI that generates text, answers questions, drafts documents, analyses data, and automates repetitive tasks based on instructions you give it. It runs on GPT-4o, one of the most advanced language models available. Used without structure, ChatGPT produces inconsistent results; used with the right prompting framework, it becomes a reliable productivity system. At AISkillAcademy in Vadodara, we teach ChatGPT not as a novelty but as a professional tool — learn the CREATE framework, build custom workflows, and leave with a personal AI toolkit built around your actual job.',
    modules: [
      { num: '01', title: 'Foundations of ChatGPT & AI Safety', desc: 'Set up your account, understand GPT-4o features, configure custom instructions, manage conversations, and apply data privacy rules at work.' },
      { num: '02', title: 'Prompting Best Practices: The CREATE Framework', desc: 'Apply the CREATE framework for structured prompting. Practice few-shot prompting, role prompting, prompt chaining, self-check loops, and Custom GPTs.' },
      { num: '03', title: 'Active Practice: Real Work Use Cases', desc: 'Draft emails, executive summaries, minutes of meetings, and reports using structured prompts. Practice data analysis and structured document creation.' },
      { num: '04', title: 'Productivity Design: Workflow & Quality Control', desc: 'Generate ATS-friendly resumes, customise cover letters, optimise for keywords, and produce LinkedIn posts, social media content, blog drafts, and personal branding copy.' },
      { num: '05', title: 'Multimodal AI & Enterprise Integration', desc: 'Explore vision, voice, and data upload features. Understand how ChatGPT fits into enterprise tools and team workflows.' },
      { num: '06 · CAPSTONE', title: 'Build an AI Productivity Workflow', desc: 'Design, chain, audit, and submit a complete end-to-end AI productivity workflow built around your professional role.' },
    ],
    useCases: [
      { title: 'Email & Communication', desc: 'Draft professional emails, follow-ups, client responses, and internal communications in seconds using structured prompts that match your tone and context.' },
      { title: 'Reports & Documents', desc: 'Generate executive summaries, minutes of meetings, project reports, and structured briefs from raw notes or data in a fraction of the usual time.' },
      { title: 'Resume & Personal Branding', desc: 'Build ATS-optimised resumes, tailor cover letters to specific job postings, and produce LinkedIn content that reflects your professional brand.' },
      { title: 'Content Creation', desc: 'Produce blog drafts, social media posts, newsletters, and marketing copy using ChatGPT as your first-draft engine, then edit to your voice.' },
      { title: 'Data Analysis', desc: 'Upload CSV or Excel files and extract insights, identify trends, and generate summaries without needing a data analyst or a spreadsheet formula.' },
      { title: 'Workflow Automation', desc: 'Design prompt chains that handle multi-step tasks across your role, reducing repetitive work and freeing time for higher-value decisions.' },
    ],
    capstone: 'A complete, personalised AI productivity toolkit built around your role: an ATS-optimised resume generated with ChatGPT, a LinkedIn bio crafted with structured prompts, a set of reusable email templates, and a personalised 30-day AI productivity plan.',
    outcomes: [
      'An ATS-optimised resume and LinkedIn bio generated with ChatGPT',
      'A set of reusable email templates for professional communication',
      'A personalised 30-day AI productivity plan built around your role',
      'Certificate on completion of the program',
    ],
    forWho: [
      { label: 'Working Professionals', desc: 'Produce better work in less time — emails, reports, summaries, and content with consistent, professional-quality output.' },
      { label: 'Students', desc: 'Write sharper assignments, SOPs, and application documents, and learn the difference between a generic AI response and one built with the right framework.' },
      { label: 'Job Seekers & Fresh Graduates', desc: 'Build an AI-powered job application toolkit: ATS-optimised resumes, tailored cover letters, and a standout LinkedIn profile.' },
      { label: 'Freelancers & Entrepreneurs', desc: 'Deliver more to clients in less time across content, communication, research, and strategy.' },
    ],
    faq: [
      { q: 'Do I need a paid ChatGPT subscription to take this course?', a: 'A free ChatGPT account gives access to GPT-4o with some usage limits. A ChatGPT Plus subscription ($20/month) gives full access without limits and is recommended for this course. We will guide you through setup on Day 1.' },
      { q: 'I already use ChatGPT. Will this course still be useful for me?', a: 'Yes. Most people who use ChatGPT regularly are still using it without a consistent framework. This course teaches structured prompting, workflow design, and advanced features like Custom GPTs that most everyday users have not explored.' },
      { q: 'Which topics does the course cover beyond basic prompting?', a: 'The CREATE framework, prompt chaining, self-check loops, Custom GPTs, multimodal inputs (vision and voice), data upload and analysis, resume generation, and enterprise integration. The course goes well beyond basic prompting.' },
      { q: 'Is this course relevant for someone in a non-technical role?', a: 'Yes. It is designed specifically for professionals in non-technical roles: marketers, HR professionals, operations managers, sales teams, educators, and anyone who works with documents, data, and communication daily.' },
      { q: 'Will the capstone project be relevant to my specific job?', a: 'Yes. The capstone is built around your actual professional role. You choose the email templates, the resume focus, and the productivity plan based on your own work context.' },
      { q: 'Is this course available online?', a: 'Yes. In-person batches run at our Vadodara centre on weekends and weekdays. Choose the online portal option if you prefer a self-paced format. Contact us for current batch dates.' },
    ],
  },
  notebooklm: {
    title: 'NotebookLM Course for Students in Vadodara',
    name: 'NotebookLM',
    tagLine: 'Your AI-powered study and research companion.',
    lead: 'Turn any document, PDF, website, or YouTube video into a structured, searchable research workspace. Whether you are working on a dissertation, preparing a university application, or studying for exams, NotebookLM compresses hours of reading into minutes of insight. Complete it in one focused day and leave with a fully built research workspace.',
    tag: 'Course 02',
    day: 'Day 2',
    hours: '4 Hours',
    level: 'Beginner',
    sessions: '8',
    tools: 'Google NotebookLM, Google Drive, Google Docs',
    colorBg: '#cfdbe1',
    what: 'NotebookLM is an AI-powered research and study tool built by Google that lets you upload your own sources — PDFs, documents, websites, and YouTube videos — and instantly generate summaries, answer questions, create study guides, and produce audio overviews based entirely on the material you provide. Unlike general AI tools that pull from the internet, NotebookLM works only with the sources you upload, so every answer is grounded in your specific material — reliable for academic work, research, and university applications where accuracy matters. At AISkillAcademy in Vadodara, we teach NotebookLM as a structured research skill: build workspaces, extract key findings, prepare SOP outlines, and compare universities side by side, all within a single session.',
    modules: [
      { num: '01', title: 'NotebookLM Interface & Setup', desc: 'Set up your Google account integration, upload sources including PDFs, documents, websites, and YouTube links, and create your first workspace.' },
      { num: '02', title: 'Smart Note Summarisation', desc: 'Generate automatic summaries of lecture notes, textbook chapters, and research papers. Practice custom Q&A against your uploaded material.' },
      { num: '03', title: 'Research Paper Analysis', desc: 'Upload academic papers, extract key findings, and generate literature review summaries. Apply Deep Research techniques for dissertation and thesis work.' },
      { num: '04', title: 'SOP & Application Prep', desc: 'Analyse university requirements, compare prospectuses, and draft SOP outlines. Practice requirement extraction with AI integrity guidelines in mind.' },
      { num: '05', title: 'Audio Overview Generation', desc: 'Convert study material into AI-generated audio summaries for revision on the go. Explore the Interactive Join feature for collaborative study.' },
      { num: '06', title: 'Assignment & Exam Prep', desc: 'Create flashcards, study guides, and practice questions directly from your uploaded course material.' },
      { num: '07', title: 'University Comparison', desc: 'Upload multiple university brochures and compare programmes, fees, and outcomes side by side using multi-source analysis.' },
      { num: '08 · CAPSTONE', title: 'Study Abroad Kit', desc: 'Build a complete NotebookLM workspace with 5 or more sources for your target university and programme.' },
    ],
    useCases: [
      { title: 'Dissertation & Thesis Research', desc: 'Upload research papers, extract key findings, and generate literature review summaries in a fraction of the time it takes to read and annotate manually.' },
      { title: 'Exam Preparation', desc: 'Convert lecture notes and textbook chapters into flashcards, practice questions, and structured study guides tailored to your exact course material.' },
      { title: 'University Applications & SOPs', desc: "Analyse university requirement documents, compare multiple programmes side by side, and draft SOP outlines grounded in the institution's actual criteria." },
      { title: 'Academic Writing', desc: 'Generate structured outlines and reference summaries from your sources to support essays, reports, and research papers with accurate, material-based citations.' },
      { title: 'Audio Revision', desc: 'Transform dense study material into audio overviews you can listen to on the go — during commutes, gym sessions, or breaks between classes.' },
      { title: 'Document-Heavy Professional Work', desc: 'Process contracts, policy documents, annual reports, and research briefs quickly by uploading them to a NotebookLM workspace and querying them directly.' },
    ],
    capstone: "A complete, structured study and application workspace: a NotebookLM workspace with 5+ uploaded sources, auto-generated summaries and a literature review draft, an SOP outline based on your target university's actual requirements, a side-by-side programme comparison, and a set of flashcards and practice questions.",
    outcomes: [
      'A NotebookLM workspace with 5+ uploaded sources, summaries, and a literature review draft',
      "An SOP outline based on your target university's actual requirements",
      'A side-by-side programme comparison and a set of flashcards and practice questions',
      'Certificate on completion of the program',
    ],
    forWho: [
      { label: 'UG & PG Students', desc: 'Spend less time reading and more time understanding — NotebookLM compresses your research process so you produce better academic work in less time.' },
      { label: 'Students Applying Abroad', desc: 'Analyse university requirements, compare programmes, and draft SOPs grounded in what each institution actually asks for, all from a single workspace.' },
      { label: 'Working Professionals', desc: 'Process large volumes of documents, reports, and research material quickly — upload, query, and extract exactly what you need without reading cover to cover.' },
      { label: 'Educators & Trainers', desc: 'Build structured content resources from your course material: study guides, question banks, and audio summaries for the students or teams you teach.' },
    ],
    faq: [
      { q: 'Do I need a paid subscription to use NotebookLM?', a: 'No. NotebookLM is free to use with a standard Google account. You do not need any paid plan to complete this course or access any of the features covered in the curriculum.' },
      { q: 'What types of sources can I upload to NotebookLM?', a: 'PDFs, Google Docs, Microsoft Word files, websites, YouTube video links, and plain text files. The course covers all major source types and teaches you how to get the best results from each.' },
      { q: 'Is NotebookLM reliable enough for academic work?', a: 'Yes, within the bounds of your uploaded sources. Unlike general AI tools, NotebookLM only draws from the material you provide, which makes it significantly more reliable for academic research. It also cites the specific section of your source for every answer.' },
      { q: 'Can I use this for my study abroad applications?', a: 'Yes. The SOP & Application Prep session and the University Comparison session are designed specifically for students preparing applications. You will practise analysing real university requirement documents during the course.' },
      { q: 'Will the workspace I build during the capstone be useful after the course?', a: 'Yes. The workspace you build is yours to keep and continue using. You can add more sources, expand your research, and use the same workspace throughout your application process or academic term.' },
      { q: 'Is this course available online?', a: 'Yes. In-person batches run at our Vadodara centre on weekends and weekdays. Choose the online portal option if you prefer a self-paced format. Contact us for current batch dates.' },
    ],
  },
  'job-search': {
    title: 'AI for Job Search Course in Vadodara',
    name: 'AI for Job Search',
    tagLine: 'Find, apply, and land jobs faster with AI-powered tools.',
    lead: 'Use AI tools across every step of the hiring process. From building an ATS-optimised resume to preparing for interviews with AI mock sessions, this course gives you a practical, end-to-end system for finding and landing jobs faster. Complete it in one focused day and leave with a fully optimised job application profile ready to submit.',
    tag: 'Course 03',
    day: 'Day 3',
    hours: '4 Hours',
    level: 'All levels',
    sessions: '8',
    tools: 'Jobscan, Rezi AI, Interview Buddy AI, LinkedIn, Durable AI, Levels.fyi',
    colorBg: '#cfddc8',
    what: 'AI for Job Search is the practice of using artificial intelligence tools to find relevant opportunities faster, build stronger application materials, prepare for interviews with greater confidence, and manage your professional presence more effectively across platforms like LinkedIn. The job market has not just become more competitive — it has become more automated: recruiters use AI-powered applicant tracking systems (ATS) to filter resumes before a human ever reads them. At AISkillAcademy in Vadodara, we teach AI for Job Search as a hands-on, tool-by-tool course — work through the actual platforms job seekers use today, from Jobscan and Rezi AI to Interview Buddy and LinkedIn Sales Navigator, and leave with a profile built to get responses.',
    modules: [
      { num: '01', title: 'AI Job Search Platforms', desc: 'Explore LinkedIn AI features, Indeed AI, Glassdoor AI, Adzuna, Google for Jobs, and Wellfound to identify and filter relevant opportunities efficiently.' },
      { num: '02', title: 'AI Resume Scanners & ATS', desc: 'Use Jobscan, Resume.io, and Kickresume to analyse and optimise your resume against the ATS algorithms used by employers.' },
      { num: '03', title: 'AI Cover Letter Generators', desc: 'Generate tailored cover letters for specific job postings using CoverDoc and Rezi AI. Practice customising tone, structure, and keywords per role.' },
      { num: '04', title: 'AI Interview Preparation', desc: 'Run AI mock interviews using Interview Buddy AI, Pramp, and Big Interview. Receive structured feedback on your responses and refine your delivery.' },
      { num: '05', title: 'AI Networking & Outreach', desc: 'Apply LinkedIn Sales Navigator basics, design AI-powered cold outreach messages, and build a recruiter engagement strategy.' },
      { num: '06', title: 'Salary Research & Negotiation', desc: 'Use Levels.fyi, Payscale AI, and Glassdoor salary data to research market rates and prepare a data-driven salary negotiation approach.' },
      { num: '07', title: 'AI Portfolio & Personal Site', desc: 'Build a professional online presence using Durable AI, Wix AI, or a Notion portfolio to showcase your work and skills.' },
      { num: '08 · CAPSTONE', title: 'Job-Ready Profile', desc: 'Optimise one resume, one cover letter, and one LinkedIn profile using AI tools end to end for a real job posting.' },
    ],
    useCases: [
      { title: 'Resume Optimisation', desc: 'Scan your existing resume against specific job postings using ATS tools. Identify missing keywords, weak bullet points, and formatting issues before a recruiter ever sees it.' },
      { title: 'Cover Letter Writing', desc: 'Generate tailored cover letters for each role in minutes. Use AI to match tone, highlight relevant experience, and structure your letter around what the employer is actually looking for.' },
      { title: 'Interview Preparation', desc: 'Practice answering common and role-specific interview questions with AI mock interview tools that give instant feedback on clarity, confidence, and content.' },
      { title: 'LinkedIn Profile Building', desc: 'Rewrite your LinkedIn headline, summary, and experience sections using AI to improve search visibility and attract recruiter attention organically.' },
      { title: 'Networking & Outreach', desc: 'Design personalised cold outreach messages to recruiters and hiring managers using AI, increasing response rates without sounding generic.' },
      { title: 'Salary Negotiation', desc: 'Research market salary ranges using AI-powered platforms before entering any negotiation, so you approach the conversation with data rather than guesswork.' },
      { title: 'Personal Portfolio', desc: 'Build a professional portfolio site or Notion page without any design or coding skills to showcase projects, certifications, and work samples.' },
    ],
    capstone: 'A complete, submission-ready application package: a resume scanned, scored, and optimised for ATS using Jobscan or Rezi AI; a tailored cover letter written for a real job posting you choose; a LinkedIn profile rewritten with AI; and a salary research summary for your target role.',
    outcomes: [
      'A resume scanned, scored, and ATS-optimised using Jobscan or Rezi AI',
      'A tailored cover letter written for a real job posting you choose',
      'A LinkedIn profile reviewed and rewritten using AI tools',
      'A salary research summary for your target role and industry',
    ],
    forWho: [
      { label: 'Fresh Graduates & Job Seekers', desc: 'Apply smarter, not harder — a stronger profile, more relevant applications, and far more confident interview prep.' },
      { label: 'Working Professionals Changing Roles', desc: 'Reposition your existing experience, identify transferable skills, and tailor your profile to the new role or industry you are moving into.' },
      { label: 'Students Preparing for Placements', desc: 'Start early: build an ATS-ready resume, practise mock interviews, and set up a LinkedIn profile recruiters can actually find.' },
      { label: 'Homemakers Returning to Work', desc: 'Re-enter the workforce with a current, professional profile and a modern, AI-powered job search toolkit after a career break.' },
    ],
    faq: [
      { q: 'Do I need to have a resume ready before attending this course?', a: 'No. Come with whatever you have — a rough draft or even just a list of your experience and education. The course teaches you to build and optimise from whatever starting point you bring.' },
      { q: 'What is an ATS and why does it matter for my job application?', a: "ATS stands for Applicant Tracking System. Most mid-to-large employers use ATS software to filter resumes automatically before a recruiter reads them. If your resume does not match the system's criteria, it gets filtered out regardless of how qualified you are. This course teaches you exactly how to pass that filter." },
      { q: 'Will the cover letter and resume I build in the capstone be ready to submit?', a: 'Yes. The capstone is designed around a real job posting you choose. By the end of the session, your resume, cover letter, and LinkedIn profile are optimised and ready to submit.' },
      { q: 'Is this course useful for someone who already has a job but wants to switch roles?', a: 'Yes. The AI tools covered are equally effective for career transitions. The resume optimisation, LinkedIn rewrite, and networking outreach sessions are particularly relevant for professionals repositioning themselves for a new role or industry.' },
      { q: 'Do the AI tools used in this course require paid subscriptions?', a: 'Most tools used in this course have free tiers that are sufficient for the course exercises. Where a paid feature is significantly better, we will point it out and explain whether it is worth it for your situation.' },
      { q: 'Is this course available online?', a: 'Yes. In-person batches run at our Vadodara centre on weekends and weekdays. Choose the online portal option if you prefer a self-paced format. Contact us for current batch dates.' },
    ],
  },
  'prompt-eng': {
    title: 'Prompt Engineering Course in Vadodara',
    name: 'Prompt Engineering',
    tagLine: 'The #1 skill of the AI era — from zero to expert.',
    lead: 'Write prompts that work: structured, tested, and built for real professional use cases. Every AI tool runs on prompts, and the quality of what you get out depends entirely on what you put in. Complete it across two focused days and walk away with a personal prompt library of 20+ tested prompts across 5 professional use cases.',
    tag: '★ Course 04 · Featured',
    day: 'Day 4–5',
    hours: '4 Hours',
    level: 'Beginner to Advanced',
    sessions: '6',
    tools: 'ChatGPT, Claude, Gemini, Google AI Studio',
    colorBg: 'var(--ink)',
    featured: true,
    what: 'Prompt Engineering is the skill of writing structured, precise instructions that get consistent, high-quality outputs from any AI tool. It covers how to give AI the right context, how to chain tasks together, how to apply reasoning frameworks, and how to build prompts that work reliably across tools like ChatGPT, Claude, and Gemini. Most people use AI by typing whatever comes to mind and hoping for the best; Prompt Engineering turns that guesswork into a repeatable system. At AISkillAcademy in Vadodara, we teach it as a hands-on skill, not theory — write prompts, test them, break them, fix them, and leave with a library of 20+ prompts you built yourself.',
    modules: [
      { num: '01', title: 'Fundamentals of Prompting', desc: 'Understand prompt components, role-based prompting, system vs user hierarchy, and ethical practices. Compare weak vs strong prompts live.' },
      { num: '02', title: 'Prompt Anatomy & Structure', desc: 'Apply the 6 building blocks of a prompt, the Google prompting framework, zero-shot vs few-shot prompting, and prompt iteration techniques. Build, convert, and debug structured prompts.' },
      { num: '03', title: 'Advanced Reasoning Labs', desc: 'Execute Chain-of-Thought (CoT), Structured CoT, Tree-of-Thought (ToT), and prompt chaining workflows. Run multi-path decision analysis and output validation exercises.' },
      { num: '04', title: 'Multimodal & Tool-Based Prompting', desc: 'Prompt for image and document analysis, code generation, and structured data extraction, and design multi-step, tool-using agentic workflows.' },
      { num: '05', title: 'Prompt Systems, Ethics & Deployment', desc: 'Build secure, scalable prompt systems. Apply prompt-injection defence, create prompt libraries, run red-team tests, and design risk-mitigation checklists.' },
      { num: '06 · CAPSTONE', title: 'Prompt Portfolio', desc: 'Build a portfolio of 10–12 prompts covering reasoning, multimodal, and industry-specific templates — the core of a 20+ prompt library you keep expanding.' },
    ],
    useCases: [
      { title: 'Content & Writing', desc: 'Write emails, reports, blog posts, and social media content with structured prompts that produce consistent, on-brand output every time.' },
      { title: 'Data & Research', desc: 'Extract insights, summarise documents, and generate analysis using prompts built for precision and structured output formats like JSON and tables.' },
      { title: 'Job Search & Career', desc: 'Produce ATS-optimised resume bullets, tailored cover letters, and LinkedIn summaries using role-specific prompting techniques.' },
      { title: 'Academics & Study', desc: 'Create study guides, generate practice questions, summarise research papers, and prepare SOPs using few-shot and structured prompting.' },
      { title: 'Workflow Automation', desc: 'Build prompt chains that handle multi-step tasks like briefing, drafting, reviewing, and formatting — without switching tools.' },
      { title: 'Business & Strategy', desc: 'Generate competitive analysis, meeting agendas, pitch outlines, and strategic frameworks using advanced reasoning prompts.' },
    ],
    capstone: 'Your personal prompt library: 20+ tested prompts across 5 professional use cases, including reasoning, multimodal, and industry-specific templates, with documented results and iteration notes — a reusable system you can expand as your work evolves.',
    outcomes: [
      'A personal prompt library with 20+ tested prompts across 5 professional use cases',
      'Reasoning prompts, multimodal prompts, and industry-specific templates',
      'Documented results and iteration notes for each prompt',
      'Certificate on completion of the program',
    ],
    forWho: [
      { label: 'Students', desc: 'Use ChatGPT more effectively for assignments, research, and SOPs. Structured prompts produce sharper output and save hours of back-and-forth.' },
      { label: 'Working Professionals', desc: 'Get what you need from AI on the first try. Every prompt you write will be deliberate, efficient, and produce output you can actually use.' },
      { label: 'Job Seekers', desc: 'Produce ATS-optimised resumes, tailored cover letters, and interview prep material faster and with more precision than any generic template.' },
      { label: 'Freelancers & Entrepreneurs', desc: 'Multiply your output across content, research, client communication, and strategy — the single highest-leverage AI skill for anyone working independently.' },
    ],
    faq: [
      { q: 'Do I need any technical background to take this course?', a: 'No technical background is required. Prompt Engineering does not involve coding, data science, or prior AI experience. If you can type a sentence and use a browser, you are ready.' },
      { q: 'Which AI tools will I be using during the course?', a: 'You practise primarily with ChatGPT, but the techniques apply to any large language model: Claude, Gemini, Copilot, or Perplexity. The frameworks are tool-agnostic and transfer across platforms.' },
      { q: 'What is the difference between this course and just using ChatGPT?', a: 'Most people use ChatGPT by trial and error. This course gives you a structured framework covering 6 building blocks, reasoning techniques, and a testing methodology, so you get reliable outputs consistently rather than occasionally.' },
      { q: 'Will I get to practise during the course or is it mostly instruction?', a: 'Expect hands-on exercises from the first session — write, test, and refine prompts throughout. The capstone is a full prompt library you build from scratch during the sessions.' },
      { q: 'Can I use the prompts I build during the course in my actual work?', a: 'Yes. Everything you build during the course is yours to keep. The prompt library you create in the capstone is a working professional tool you can use, share, and expand immediately.' },
      { q: 'Is this course available online?', a: 'Yes. In-person batches run at our Vadodara centre on weekends and weekdays. Choose the online portal option if you prefer a self-paced format. Contact us for current batch dates.' },
    ],
  },
  'no-code': {
    title: 'No-Code Development Course in Vadodara',
    name: 'No-Code Development',
    tagLine: 'Build apps and automate workflows. Zero coding required.',
    lead: 'Go from idea to a live, deployed application in a single day. This course covers everything from UI design and database basics to version control and live deployment on Vercel. You do not need to write a single line of code to finish with a working product on a real URL — built, pushed to GitHub, and deployed live.',
    tag: 'Course 05',
    day: 'Day 6',
    hours: '4 Hours',
    level: 'Beginner',
    sessions: '8',
    tools: 'Antigravity, MongoDB, GitHub, Vercel',
    colorBg: '#f3dcc7',
    what: 'No-Code Development is the practice of building functional websites, applications, and automated workflows using visual tools and AI-powered platforms — without writing traditional programming code. It uses drag-and-drop builders, pre-built components, and AI assistants to handle what developers previously had to code manually. Until recently, building a digital product meant hiring a developer or spending months learning to code; no-code tools have changed that. At AISkillAcademy in Vadodara, we teach No-Code Development as a practical, project-based course: design a UI, connect a database, push your project to GitHub, and deploy it live on Vercel — all in one day and all without writing code.',
    modules: [
      { num: '01', title: 'Introduction to No-Code', desc: 'Understand what no-code is, its real-world use cases, the tools available, and why it matters for students, professionals, and entrepreneurs.' },
      { num: '02', title: 'No-Code Ecosystem Overview', desc: 'Explore the categories of no-code tools — app builders, website builders, databases, and deployment platforms — and understand when to use each.' },
      { num: '03', title: 'UI/UX Basics for No-Code', desc: 'Apply layout principles, colour theory basics, and user flow design to build interfaces that are functional and easy to navigate.' },
      { num: '04', title: 'Building Your First App', desc: 'Build a simple website step by step using Antigravity, covering page structure, components, styling, and content management.' },
      { num: '05', title: 'Database & Backend Basics', desc: 'Connect a MongoDB database to your application and practice CRUD operations: Create, Read, Update, and Delete.' },
      { num: '06', title: 'Version Control Basics with GitHub', desc: 'Set up a GitHub repository, understand version control concepts, and push your project to GitHub using the no-code workflow.' },
      { num: '07', title: 'Deployment with Vercel', desc: 'Deploy your application live on Vercel, connect your GitHub repository, and publish your project to a real URL.' },
      { num: '08 · CAPSTONE', title: 'Final Project & Live Deployment', desc: 'Build your mini-project, push it to GitHub, deploy it on Vercel, and walk away with a live, functional application.' },
    ],
    useCases: [
      { title: 'Portfolio Websites', desc: 'Build a professional portfolio site that showcases your work, projects, and skills. Deploy it on a live URL you can share with recruiters, clients, and collaborators.' },
      { title: 'Business Landing Pages', desc: 'Launch a product or service landing page without hiring a developer. Update it yourself, test variations, and go live in hours rather than weeks.' },
      { title: 'Internal Tools & Dashboards', desc: 'Build simple internal tools for tracking tasks, managing data, or visualising information without relying on a developer or a complex software setup.' },
      { title: 'Startup MVPs', desc: 'Validate a business idea by building a minimum viable product quickly. Test it with real users before investing in full development.' },
      { title: 'Workflow Automation', desc: 'Connect apps and automate repetitive tasks across tools you already use, reducing manual work and improving consistency.' },
      { title: 'Client Deliverables for Freelancers', desc: 'Offer website and app building as a service. Use no-code tools to deliver fast, professional results at a lower cost than traditional development.' },
      { title: 'Student Projects & Capstones', desc: 'Submit a live, deployed application as part of your academic portfolio or internship application — a tangible, functional project to show employers.' },
    ],
    capstone: 'A real, working mini-application — a portfolio site, task tracker, or contact form — pushed to a version-controlled GitHub repository and deployed live on Vercel with a public URL you can share immediately. Not a mockup or a prototype: a real, working application.',
    outcomes: [
      'A working mini-application (portfolio site, task tracker, or contact form)',
      'A GitHub repository with your project pushed and version-controlled',
      'A live Vercel deployment with a public URL you can share immediately',
      'Certificate on completion of the program',
    ],
    forWho: [
      { label: 'Entrepreneurs & Startup Founders', desc: 'Validate your idea without a developer. Build a working MVP, test it with real users, and iterate quickly without a technical co-founder or agency.' },
      { label: 'Freelancers', desc: 'Add website and app building to your service offering. Deliver professional digital products at speed, without the overhead of traditional development.' },
      { label: 'Students & Fresh Graduates', desc: 'Stand out in placements and job applications with a live, deployed project in your portfolio. Employers notice candidates who can build, not just study.' },
      { label: 'Working Professionals', desc: 'Solve workflow problems at work by building simple internal tools, dashboards, or trackers — without raising a development ticket or waiting on IT.' },
    ],
    faq: [
      { q: 'Do I need any coding knowledge to take this course?', a: 'No coding knowledge is required at any level. This course is designed specifically for people who have never written code. If you can use a browser and follow step-by-step instructions, you can complete it and deploy a live application by the end of Day 6.' },
      { q: 'What kind of application will I build in this course?', a: 'Choose from a portfolio site, a task tracker, or a contact form based on what is most relevant to your goals. The course is structured so your capstone is something you can actually use, not a generic classroom exercise.' },
      { q: 'Will my application actually be live on the internet after this course?', a: 'Yes. The deployment session covers pushing your project to GitHub and deploying it on Vercel, which gives it a real, publicly accessible URL. You leave with a live application, not a local file on your laptop.' },
      { q: 'What is GitHub and do I need prior experience with it?', a: 'GitHub is a platform for storing and managing code and project files. No prior experience is needed — the course covers GitHub from scratch using the no-code workflow, so you understand version control without using the command line.' },
      { q: 'Can I use what I build in this course for a real client or business project?', a: 'Yes. Everything you build during the course is yours. The skills and tools covered are the same ones used by no-code professionals for real client work and business projects.' },
      { q: 'Is this course available online?', a: 'Yes. In-person batches run at our Vadodara centre on weekends and weekdays. Choose the online portal option if you prefer a self-paced format. Contact us for current batch dates.' },
    ],
  },
};

/* ---- Related courses map ---- */
const related = {
  chatgpt: ['prompt-eng', 'job-search'],
  notebooklm: ['chatgpt', 'prompt-eng'],
  'job-search': ['chatgpt', 'prompt-eng'],
  'prompt-eng': ['chatgpt', 'no-code'],
  'no-code': ['prompt-eng', 'job-search'],
};

/* ---- FAQ Accordion item ---- */
function FaqItem({ q, a }) {
  const [open, setOpen] = useState(false);
  return (
    <div
      className="faq-item"
      style={{ overflow: 'hidden' }}
    >
      <button className="faq-q" onClick={() => setOpen((v) => !v)}>
        <span>{q}</span>
        <span className="plus" style={{ transform: open ? 'rotate(45deg)' : 'rotate(0deg)', background: open ? 'var(--primary)' : 'var(--paper)', color: open ? 'var(--cream)' : 'var(--ink)', transition: 'transform .2s ease, background .2s ease, color .2s ease' }}>+</span>
      </button>
      <AnimatePresence initial={false}>
        {open && (
          <motion.div
            key="answer"
            initial={{ height: 0, opacity: 0 }}
            animate={{ height: 'auto', opacity: 1 }}
            exit={{ height: 0, opacity: 0 }}
            transition={{ duration: 0.28, ease: 'easeInOut' }}
            style={{ overflow: 'hidden' }}
          >
            <div className="faq-a">{a}</div>
          </motion.div>
        )}
      </AnimatePresence>
    </div>
  );
}

/* ---- Main component ---- */
export default function CourseDetail() {
  const [searchParams] = useSearchParams();
  const cKey = searchParams.get('c') || 'prompt-eng';
  const c = coursesData[cKey] || coursesData['prompt-eng'];

  useEffect(() => {
    document.title = `${c.title} — AI Skill Academy`;
    window.scrollTo({ top: 0 });
  }, [cKey, c.title]);

  const relatedKeys = related[cKey] || [];
  const isFeatured = !!c.featured;

  return (
    <main>
      {/* =========================================================
          1. PAGE HERO
         ========================================================= */}
      <section
        className="page-hero"
        style={{ background: isFeatured ? 'var(--ink)' : 'var(--paper-dark)' }}
      >
        <div className="wrap">
          <div className="breadcrumb" style={isFeatured ? { color: 'rgba(247,243,233,0.5)' } : {}}>
            <Link to="/" style={isFeatured ? { color: 'rgba(247,243,233,0.7)' } : {}}>Home</Link>
            <span className="sep">/</span>
            <Link to="/courses" style={isFeatured ? { color: 'rgba(247,243,233,0.7)' } : {}}>Courses</Link>
            <span className="sep">/</span>
            <span>{c.title}</span>
          </div>

          <div
            className="detail-grid"
            style={{
              display: 'grid',
              gridTemplateColumns: '1fr 340px',
              gap: 'clamp(32px, 5vw, 64px)',
              alignItems: 'start',
              marginTop: '32px',
            }}
          >
            {/* Left: hero content */}
            <motion.div {...fadeInUp}>
              <div style={{ display: 'flex', gap: '8px', flexWrap: 'wrap', marginBottom: '16px' }}>
                <span className="tag" style={isFeatured ? { background: 'var(--accent)', color: 'var(--cream)' } : {}}>{c.tag}</span>
                <span className="tag tag-dark" style={isFeatured ? { background: 'rgba(255,255,255,0.1)', color: 'var(--paper)' } : {}}>{c.day}</span>
                <span className="tag" style={isFeatured ? { background: 'rgba(255,255,255,0.08)', color: 'rgba(247,243,233,0.8)' } : { background: 'var(--blue-soft)', color: 'var(--blue)' }}>{c.level}</span>
              </div>

              <h1 style={isFeatured ? { color: 'var(--paper)' } : {}}>{c.title}</h1>
              <p style={{
                fontSize: 'clamp(1.05rem, 1.6vw, 1.2rem)',
                color: isFeatured ? 'rgba(247,243,233,0.78)' : 'var(--ink-soft)',
                marginTop: '18px',
                maxWidth: '620px',
                lineHeight: 1.65,
              }}>
                {c.lead}
              </p>

              {/* Stats bar */}
              <div style={{
                display: 'flex',
                gap: '0',
                flexWrap: 'wrap',
                marginTop: '32px',
                background: isFeatured ? 'rgba(255,255,255,0.06)' : 'var(--white)',
                border: isFeatured ? '1px solid rgba(255,255,255,0.12)' : 'var(--border)',
                boxShadow: 'var(--shadow-sm)',
              }}>
                {[
                  { label: 'Sessions', val: c.sessions },
                  { label: 'Duration', val: c.hours },
                  { label: 'Capstone', val: 'Yes' },
                  { label: 'Certificate', val: 'Yes' },
                ].map((s, i) => (
                  <div key={s.label} style={{
                    flex: '1 1 80px',
                    padding: '20px 24px',
                    borderRight: i < 3 ? (isFeatured ? '1px solid rgba(255,255,255,0.1)' : 'var(--border)') : 'none',
                  }}>
                    <div style={{ fontFamily: 'var(--font-mono)', fontSize: '11px', letterSpacing: '0.1em', textTransform: 'uppercase', color: isFeatured ? 'rgba(247,243,233,0.5)' : 'var(--muted)', marginBottom: '4px' }}>{s.label}</div>
                    <div style={{ fontFamily: 'var(--font-display)', fontSize: '24px', fontWeight: 700, color: isFeatured ? 'var(--paper)' : 'var(--ink)' }}>{s.val}</div>
                  </div>
                ))}
              </div>

              {/* Tools strip */}
              {c.tools && (
                <div style={{ marginTop: '24px' }}>
                  <div style={{ fontFamily: 'var(--font-mono)', fontSize: '11px', letterSpacing: '0.1em', textTransform: 'uppercase', color: isFeatured ? 'rgba(247,243,233,0.5)' : 'var(--muted)', marginBottom: '12px' }}>
                    Tools you'll use
                  </div>
                  <div style={{ display: 'flex', gap: '8px', flexWrap: 'wrap' }}>
                    {c.tools.split(',').map((t) => (
                      <span
                        key={t}
                        className="tag tag-outline"
                        style={isFeatured ? { borderColor: 'rgba(247,243,233,0.3)', color: 'rgba(247,243,233,0.8)' } : {}}
                      >
                        {t.trim()}
                      </span>
                    ))}
                  </div>
                </div>
              )}
            </motion.div>

            {/* Right: enroll aside */}
            <motion.aside
              className="enroll-aside"
              initial={{ opacity: 0, y: 20 }}
              animate={{ opacity: 1, y: 0 }}
              transition={{ delay: 0.25, duration: 0.6 }}
              style={{
                background: 'var(--white)',
                border: '2px solid var(--ink)',
                boxShadow: 'var(--shadow-lg)',
                padding: '28px',
                position: 'sticky',
                top: '96px',
              }}
            >
              <div style={{ fontFamily: 'var(--font-mono)', fontSize: '12px', letterSpacing: '0.1em', textTransform: 'uppercase', color: 'var(--muted)', marginBottom: '6px' }}>
                Single course price
              </div>
              <div style={{ fontFamily: 'var(--font-display)', fontSize: '52px', fontWeight: 700, lineHeight: 1, marginBottom: '4px' }}>
                ₹6,000
              </div>
              <div style={{ fontFamily: 'var(--font-mono)', fontSize: '11px', letterSpacing: '0.08em', textTransform: 'uppercase', color: 'var(--muted)', marginBottom: '20px' }}>
                Incl. GST · Pay once · Re-attend free
              </div>

              <Link className="btn btn-primary" style={{ width: '100%', marginBottom: '8px' }} to={`/enroll?course=${cKey}`}>
                Enroll Now →
              </Link>
              <Link className="btn btn-sm" style={{ width: '100%' }} to="/pricing">
                See bundle options →
              </Link>

              <div style={{ marginTop: '24px', paddingTop: '20px', borderTop: '2px dashed var(--ink)', fontFamily: 'var(--font-mono)', fontSize: '11px', letterSpacing: '0.08em', textTransform: 'uppercase', color: 'var(--muted)' }}>
                <div style={{ display: 'flex', justifyContent: 'space-between', marginBottom: '8px' }}>
                  <span>Schedule</span><span style={{ color: 'var(--ink)', fontWeight: 700 }}>Weekdays &amp; Weekends</span>
                </div>
                <div style={{ display: 'flex', justifyContent: 'space-between', marginBottom: '8px' }}>
                  <span>Mode</span><span style={{ color: 'var(--ink)', fontWeight: 700 }}>In-person · Vadodara</span>
                </div>
                <div style={{ display: 'flex', justifyContent: 'space-between' }}>
                  <span>Online</span><span style={{ color: 'var(--primary)', fontWeight: 700 }}>Also available</span>
                </div>
              </div>
            </motion.aside>
          </div>
        </div>
      </section>

      {/* =========================================================
          2. WHAT IS THIS COURSE
         ========================================================= */}
      <section>
        <div className="wrap">
          <div style={{ display: 'grid', gridTemplateColumns: '1fr 1fr', gap: 'clamp(32px, 5vw, 72px)', alignItems: 'start' }} className="outcomes-grid">
            <motion.div {...fadeInUp}>
              <div className="section-eyebrow">01 · Overview</div>
              <h2 style={{ margin: '16px 0 20px' }}>What is {c.name}?</h2>
            </motion.div>
            <motion.div {...fadeInUp} transition={{ delay: 0.15, duration: 0.6, ease: 'easeOut' }}>
              <p style={{ color: 'var(--ink-soft)', lineHeight: 1.75, fontSize: 'clamp(1rem, 1.4vw, 1.1rem)' }}>{c.what}</p>
            </motion.div>
          </div>
        </div>
      </section>

      {/* =========================================================
          3. MODULES
         ========================================================= */}
      <section style={{ background: 'var(--paper-dark)', borderTop: 'var(--border)', borderBottom: 'var(--border)' }}>
        <div className="wrap">
          <motion.div {...fadeInUp} className="sec-head">
            <div className="section-eyebrow">02 · Curriculum</div>
            <h2>{c.modules.length} sessions. One sharp skill.</h2>
          </motion.div>

          <motion.div
            variants={staggerContainer}
            initial="hidden"
            whileInView="show"
            viewport={{ once: true, margin: '-50px' }}
            style={{ display: 'grid', gridTemplateColumns: 'repeat(auto-fit, minmax(280px, 1fr))', gap: '20px' }}
          >
            {c.modules.map((m) => {
              const isCapstone = m.num.includes('CAPSTONE');
              return (
                <motion.div
                  key={m.num}
                  className="card"
                  variants={staggerItem}
                  style={{ background: isCapstone ? 'var(--cream)' : 'var(--white)', borderColor: isCapstone ? 'var(--accent)' : 'var(--line)' }}
                >
                  <span style={{ fontFamily: 'var(--font-mono)', fontWeight: 700, color: 'var(--accent)', fontSize: '12px', letterSpacing: '0.12em', textTransform: 'uppercase' }}>
                    MODULE {m.num}
                  </span>
                  <h3 style={{ margin: '12px 0 8px', fontSize: 'clamp(1.1rem, 1.8vw, 1.3rem)' }}>{m.title}</h3>
                  <p style={{ color: 'var(--ink-soft)', fontSize: '15px', lineHeight: 1.6 }}>{m.desc}</p>
                </motion.div>
              );
            })}
          </motion.div>
        </div>
      </section>

      {/* =========================================================
          4. USE CASES
         ========================================================= */}
      <section>
        <div className="wrap">
          <motion.div {...fadeInUp} className="sec-head">
            <div className="section-eyebrow">03 · Use Cases</div>
            <h2>What you'll actually do with this.</h2>
            <p>Every technique in this course is grounded in a real task — not a classroom exercise.</p>
          </motion.div>

          <motion.div
            variants={staggerContainer}
            initial="hidden"
            whileInView="show"
            viewport={{ once: true, margin: '-50px' }}
            style={{ display: 'grid', gridTemplateColumns: 'repeat(auto-fit, minmax(260px, 1fr))', gap: '20px' }}
          >
            {c.useCases.map((u) => (
              <motion.div key={u.title} className="card" variants={staggerItem}>
                <div style={{ width: '8px', height: '8px', background: 'var(--accent)', borderRadius: '50%', marginBottom: '16px' }} />
                <h4 style={{ marginBottom: '10px' }}>{u.title}</h4>
                <p style={{ color: 'var(--ink-soft)', fontSize: '15px', lineHeight: 1.6 }}>{u.desc}</p>
              </motion.div>
            ))}
          </motion.div>
        </div>
      </section>

      {/* =========================================================
          5. CAPSTONE
         ========================================================= */}
      <section style={{ background: 'var(--ink)', color: 'var(--paper)', borderTop: 'var(--border)' }}>
        <div className="wrap">
          <div style={{ display: 'grid', gridTemplateColumns: '1fr 1fr', gap: 'clamp(32px, 5vw, 72px)', alignItems: 'center' }} className="outcomes-grid">
            <motion.div {...fadeInUp}>
              <div className="section-eyebrow" style={{ background: 'rgba(200,122,78,0.2)', color: 'var(--accent-soft)' }}>
                04 · Capstone Project
              </div>
              <h2 style={{ color: 'var(--paper)', margin: '16px 0 20px' }}>What you build and keep.</h2>
              <p style={{ color: 'rgba(247,243,233,0.72)', lineHeight: 1.7 }}>
                Every course ends with a capstone project you build yourself during the session —
                not a homework assignment. You leave with a real, usable deliverable.
              </p>
            </motion.div>
            <motion.div
              {...fadeInUp}
              transition={{ delay: 0.2, duration: 0.6, ease: 'easeOut' }}
              style={{
                background: 'rgba(255,255,255,0.05)',
                border: '1px solid rgba(255,255,255,0.1)',
                padding: 'clamp(24px, 3vw, 40px)',
              }}
            >
              <div style={{ fontFamily: 'var(--font-mono)', fontSize: '11px', letterSpacing: '0.2em', textTransform: 'uppercase', color: 'var(--accent)', marginBottom: '16px' }}>
                Your capstone deliverable
              </div>
              <p style={{ color: 'rgba(247,243,233,0.88)', fontSize: 'clamp(1rem, 1.4vw, 1.1rem)', lineHeight: 1.7 }}>{c.capstone}</p>
            </motion.div>
          </div>
        </div>
      </section>

      {/* =========================================================
          6. WHO THIS IS FOR
         ========================================================= */}
      <section>
        <div className="wrap">
          <motion.div {...fadeInUp} className="sec-head">
            <div className="section-eyebrow">05 · Who This Is For</div>
            <h2>Built for real people. Not abstract learners.</h2>
          </motion.div>

          <motion.div
            variants={staggerContainer}
            initial="hidden"
            whileInView="show"
            viewport={{ once: true, margin: '-50px' }}
            style={{ display: 'grid', gridTemplateColumns: 'repeat(2, 1fr)', gap: '20px' }}
            className="outcomes-grid"
          >
            {c.forWho.map((p) => (
              <motion.div
                key={p.label}
                className="card"
                variants={staggerItem}
                style={{ display: 'flex', gap: '20px', alignItems: 'flex-start' }}
              >
                <div style={{
                  width: '40px',
                  height: '40px',
                  background: 'var(--primary-soft)',
                  color: 'var(--primary-dark)',
                  display: 'grid',
                  placeItems: 'center',
                  borderRadius: '50%',
                  flexShrink: 0,
                  fontWeight: 700,
                  fontFamily: 'var(--font-display)',
                  fontSize: '18px',
                }}>
                  {p.label[0]}
                </div>
                <div>
                  <h4 style={{ marginBottom: '6px' }}>{p.label}</h4>
                  <p style={{ color: 'var(--ink-soft)', fontSize: '15px', lineHeight: 1.6 }}>{p.desc}</p>
                </div>
              </motion.div>
            ))}
          </motion.div>
        </div>
      </section>

      {/* =========================================================
          7. OUTCOMES
         ========================================================= */}
      <section style={{ background: 'var(--paper-dark)', borderTop: 'var(--border)', borderBottom: 'var(--border)' }}>
        <div className="wrap">
          <div style={{ display: 'grid', gridTemplateColumns: '1fr 1fr', gap: 'clamp(32px, 5vw, 72px)' }} className="outcomes-grid">
            <motion.div {...fadeInUp}>
              <div className="section-eyebrow">06 · Outcomes</div>
              <h2 style={{ margin: '16px 0 16px' }}>What you walk away with.</h2>
              <p style={{ color: 'var(--ink-soft)' }}>Real, portable artifacts — not just a certificate to frame.</p>
            </motion.div>

            <motion.div
              style={{ display: 'flex', flexDirection: 'column', gap: '14px' }}
              variants={staggerContainer}
              initial="hidden"
              whileInView="show"
              viewport={{ once: true, margin: '-50px' }}
            >
              {c.outcomes.map((o) => (
                <motion.div
                  key={o}
                  variants={staggerItem}
                  style={{ display: 'flex', gap: '14px', padding: '18px', background: 'var(--white)', border: 'var(--border)', boxShadow: 'var(--shadow-sm)', alignItems: 'flex-start' }}
                >
                  <div style={{ width: '28px', height: '28px', background: 'var(--primary)', color: 'var(--cream)', display: 'grid', placeItems: 'center', borderRadius: '50%', flexShrink: 0, fontWeight: 700, fontSize: '13px' }}>
                    ✓
                  </div>
                  <div style={{ fontSize: '15px', lineHeight: 1.6 }}>{o}</div>
                </motion.div>
              ))}
            </motion.div>
          </div>
        </div>
      </section>

      {/* =========================================================
          8. FAQ
         ========================================================= */}
      <section>
        <div className="wrap">
          <motion.div {...fadeInUp} className="sec-head">
            <div className="section-eyebrow">07 · FAQ</div>
            <h2>Common questions.</h2>
          </motion.div>

          <motion.div
            className="faq-list"
            style={{ maxWidth: '780px' }}
            variants={staggerContainer}
            initial="hidden"
            whileInView="show"
            viewport={{ once: true, margin: '-50px' }}
          >
            {c.faq.map((item) => (
              <motion.div key={item.q} variants={staggerItem}>
                <FaqItem q={item.q} a={item.a} />
              </motion.div>
            ))}
          </motion.div>
        </div>
      </section>

      {/* =========================================================
          9. RELATED COURSES
         ========================================================= */}
      {relatedKeys.length > 0 && (
        <section style={{ background: 'var(--paper-dark)', borderTop: 'var(--border)' }}>
          <div className="wrap">
            <motion.div {...fadeInUp} className="sec-head">
              <div className="section-eyebrow">08 · Related Courses</div>
              <h2>Continue your learning path.</h2>
            </motion.div>

            <motion.div
              style={{ display: 'grid', gridTemplateColumns: 'repeat(auto-fit, minmax(280px, 1fr))', gap: '22px' }}
              variants={staggerContainer}
              initial="hidden"
              whileInView="show"
              viewport={{ once: true, margin: '-50px' }}
            >
              {relatedKeys.map((rk) => {
                const r = coursesData[rk];
                if (!r) return null;
                return (
                  <motion.div key={rk} className="card" variants={staggerItem} style={{ display: 'flex', flexDirection: 'column', gap: '14px' }}>
                    <div>
                      <span className="tag" style={{ marginBottom: '12px' }}>{r.tag}</span>
                    </div>
                    <h3 style={{ fontSize: 'clamp(1.1rem, 1.8vw, 1.3rem)' }}>{r.title}</h3>
                    <p style={{ color: 'var(--ink-soft)', fontSize: '15px', flex: 1, lineHeight: 1.6 }}>{r.lead}</p>
                    <div style={{ display: 'flex', gap: '12px', flexWrap: 'wrap', marginTop: 'auto' }}>
                      <Link className="btn btn-primary btn-sm" to={`/course-detail?c=${rk}`}>Details →</Link>
                      <Link className="btn btn-sm" to={`/enroll?course=${rk}`}>Enroll</Link>
                    </div>
                  </motion.div>
                );
              })}
            </motion.div>
          </div>
        </section>
      )}

      {/* =========================================================
          10. CTA BAND
         ========================================================= */}
      <section className="cta-band">
        <div className="wrap" style={{ position: 'relative', zIndex: 1 }}>
          <motion.div {...fadeInUp}>
            <h2>Ready to enroll?</h2>
            <p>Join the next batch at AISkillAcademy in Vadodara — or enroll online today.</p>
            <div style={{ display: 'flex', gap: '16px', justifyContent: 'center', flexWrap: 'wrap' }}>
              <Link className="btn btn-dark btn-lg" to={`/enroll?course=${cKey}`}>Enroll Now →</Link>
              <Link className="btn btn-lg" to="/courses" style={{ background: 'var(--cream)', color: 'var(--ink)' }}>Browse All Courses</Link>
            </div>
          </motion.div>
        </div>
      </section>
    </main>
  );
}
