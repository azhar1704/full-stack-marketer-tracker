const { useState, useEffect } = React;

// Icon components (simplified versions of Lucide icons)
const Icon = (props) => (
  <svg viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2" strokeLinecap="round" strokeLinejoin="round" {...props} />
);

const Check = (props) => (
  <Icon {...props}>
    <polyline points="20 6 9 17 4 12" />
  </Icon>
);

const CheckCircle = (props) => (
  <Icon {...props}>
    <circle cx="12" cy="12" r="10" />
    <polyline points="16 12 11 17 8 14" />
  </Icon>
);

const Circle = (props) => (
  <Icon {...props}>
    <circle cx="12" cy="12" r="10" />
  </Icon>
);

const ChevronDown = (props) => (
  <Icon {...props}>
    <polyline points="6 9 12 15 18 9" />
  </Icon>
);

const ChevronUp = (props) => (
  <Icon {...props}>
    <polyline points="6 15 12 9 18 15" />
  </Icon>
);

const Calendar = (props) => (
  <Icon {...props}>
    <rect x="3" y="4" width="18" height="18" rx="2" ry="2" />
    <line x1="16" y1="2" x2="16" y2="6" />
    <line x1="8" y1="2" x2="8" y2="6" />
    <line x1="3" y1="10" x2="21" y2="10" />
  </Icon>
);

const Book = (props) => (
  <Icon {...props}>
    <path d="M4 19.5A2.5 2.5 0 0 1 6.5 17H20" />
    <path d="M4 4.5A2.5 2.5 0 0 1 6.5 2H20v15H6.5A2.5 2.5 0 0 0 4 19.5z" />
  </Icon>
);

const Briefcase = (props) => (
  <Icon {...props}>
    <rect x="2" y="7" width="20" height="14" rx="2" ry="2" />
    <path d="M16 3h-8v4h8V3z" />
  </Icon>
);

const BarChart = (props) => (
  <Icon {...props}>
    <line x1="12" y1="20" x2="12" y2="10" />
    <line x1="18" y1="20" x2="18" y2="4" />
    <line x1="6" y1="20" x2="6" y2="14" />
  </Icon>
);

const Award = (props) => (
  <Icon {...props}>
    <circle cx="12" cy="8" r="6" />
    <path d="M15 15l2 5-5-2-5 2 2-5" />
  </Icon>
);

const FullStackMarketerTracker = () => {
  const [phases, setPhases] = useState(() => {
    const saved = localStorage.getItem('marketingProgressData');
    return saved ? JSON.parse(saved) : initialData;
  });

  const [expandedPhases, setExpandedPhases] = useState(() => {
    return initialData.map((_, index) => index === 0);
  });

  const [expandedMonths, setExpandedMonths] = useState(() => {
    return initialData.map(phase => phase.months.map((_, index) => index === 0));
  });

  useEffect(() => {
    localStorage.setItem('marketingProgressData', JSON.stringify(phases));
  }, [phases]);

  const calculateOverallProgress = () => {
    let total = 0;
    let completed = 0;
    phases.forEach(p => {
      p.months.forEach(m => {
        m.weeks.forEach(w => {
          w.tasks.forEach(t => {
            total++;
            if (t.completed) completed++;
          });
        });
      });
    });
    return total > 0 ? Math.round((completed / total) * 100) : 0;
  };

  const calculatePhaseProgress = (phaseIndex) => {
    let total = 0;
    let completed = 0;
    phases[phaseIndex].months.forEach(m => {
      m.weeks.forEach(w => {
        w.tasks.forEach(t => {
          total++;
          if (t.completed) completed++;
        });
      });
    });
    return total > 0 ? Math.round((completed / total) * 100) : 0;
  };

  const calculateMonthProgress = (phaseIndex, monthIndex) => {
    let total = 0;
    let completed = 0;
    phases[phaseIndex].months[monthIndex].weeks.forEach(w => {
      w.tasks.forEach(t => {
        total++;
        if (t.completed) completed++;
      });
    });
    return total > 0 ? Math.round((completed / total) * 100) : 0;
  };

  const toggleTask = (phaseIndex, monthIndex, weekIndex, taskIndex) => {
    const newPhases = [...phases];
    const task = newPhases[phaseIndex].months[monthIndex].weeks[weekIndex].tasks[taskIndex];
    task.completed = !task.completed;
    setPhases(newPhases);
  };

  const togglePhaseExpand = (index) => {
    const arr = [...expandedPhases];
    arr[index] = !arr[index];
    setExpandedPhases(arr);
  };

  const toggleMonthExpand = (phaseIndex, monthIndex) => {
    const arr = [...expandedMonths];
    arr[phaseIndex][monthIndex] = !arr[phaseIndex][monthIndex];
    setExpandedMonths(arr);
  };

  const overallProgress = calculateOverallProgress();

  return (
    <div className="max-w-4xl mx-auto p-4 bg-gray-50 min-h-screen">
      <h1 className="text-2xl font-bold text-center mb-6">Full-Stack Marketer Progress Tracker</h1>
      <div className="mb-8 bg-white p-6 rounded-lg shadow">
        <div className="flex justify-between items-center mb-2">
          <h2 className="text-lg font-semibold">Overall Progress</h2>
          <span className="text-lg font-bold">{overallProgress}%</span>
        </div>
        <div className="w-full bg-gray-200 rounded-full h-4 mb-4">
          <div className="bg-blue-600 h-4 rounded-full" style={{ width: `${overallProgress}%` }}></div>
        </div>
        <div className="grid grid-cols-2 md:grid-cols-4 gap-4 mt-4">
          <StatCard icon={<Calendar className="text-blue-500" />} title="Timeline" value="15 months" />
          <StatCard icon={<Book className="text-green-500" />} title="Skills" value="25+" />
          <StatCard icon={<Briefcase className="text-purple-500" />} title="Projects" value="30+" />
          <StatCard icon={<Award className="text-yellow-500" />} title="Milestones" value="5" />
        </div>
      </div>
      {phases.map((phase, phaseIndex) => (
        <div key={`phase-${phaseIndex}`} className="mb-6 bg-white rounded-lg shadow overflow-hidden">
          <div className="flex items-center justify-between p-4 cursor-pointer hover:bg-gray-50" onClick={() => togglePhaseExpand(phaseIndex)}>
            <div className="flex items-center">
              <PhaseIcon phaseIndex={phaseIndex} />
              <h2 className="text-lg font-semibold ml-2">{phase.name}</h2>
              <span className="text-xs bg-gray-200 text-gray-700 px-2 py-1 rounded ml-3">{phase.timeframe}</span>
            </div>
            <div className="flex items-center">
              <span className="mr-3 font-medium">{calculatePhaseProgress(phaseIndex)}%</span>
              {expandedPhases[phaseIndex] ? <ChevronUp size={20} /> : <ChevronDown size={20} />}
            </div>
          </div>
          <div className="w-full bg-gray-200 h-1">
            <div className="bg-blue-600 h-1" style={{ width: `${calculatePhaseProgress(phaseIndex)}%` }}></div>
          </div>
          {expandedPhases[phaseIndex] && (
            <div className="p-3">
              {phase.months.map((month, monthIndex) => (
                <div key={`month-${phaseIndex}-${monthIndex}`} className="mb-3 bg-gray-50 rounded-md overflow-hidden">
                  <div className="flex items-center justify-between p-3 cursor-pointer hover:bg-gray-100" onClick={() => toggleMonthExpand(phaseIndex, monthIndex)}>
                    <h3 className="font-medium">{month.name}</h3>
                    <div className="flex items-center">
                      <span className="mr-3 text-sm">{calculateMonthProgress(phaseIndex, monthIndex)}%</span>
                      {expandedMonths[phaseIndex][monthIndex] ? <ChevronUp size={16} /> : <ChevronDown size={16} />}
                    </div>
                  </div>
                  {expandedMonths[phaseIndex][monthIndex] && (
                    <div className="px-3 pb-3">
                      {month.weeks.map((week, weekIndex) => (
                        <div key={`week-${phaseIndex}-${monthIndex}-${weekIndex}`} className="mb-2">
                          <h4 className="text-sm font-medium text-gray-700 mb-1">{week.name}</h4>
                          <div className="ml-2">
                            {week.tasks.map((task, taskIndex) => (
                              <div key={`task-${phaseIndex}-${monthIndex}-${weekIndex}-${taskIndex}`} className="flex items-start py-1">
                                <div className="flex-shrink-0 cursor-pointer mt-0.5" onClick={() => toggleTask(phaseIndex, monthIndex, weekIndex, taskIndex)}>
                                  {task.completed ? <CheckCircle size={18} className="text-green-500" /> : <Circle size={18} className="text-gray-400" />}
                                </div>
                                <div className="ml-2">
                                  <div className={`text-sm ${task.completed ? 'line-through text-gray-500' : 'text-gray-800'}`}>{task.description}</div>
                                  {task.details && <div className="text-xs text-gray-500 mt-0.5">{task.details}</div>}
                                </div>
                              </div>
                            ))}
                          </div>
                        </div>
                      ))}
                    </div>
                  )}
                </div>
              ))}
            </div>
          )}
        </div>
      ))}
      <div className="text-center text-xs text-gray-500 mt-8 mb-4">Progress data is saved automatically in your browser</div>
    </div>
  );
};

const StatCard = ({ icon, title, value }) => (
  <div className="bg-gray-50 p-3 rounded-md border border-gray-100">
    <div className="flex items-center mb-1">
      {icon}
      <span className="text-sm text-gray-600 ml-1">{title}</span>
    </div>
    <div className="text-lg font-bold">{value}</div>
  </div>
);

const PhaseIcon = ({ phaseIndex }) => {
  const icons = [
    <Book size={18} className="text-blue-500" />,
    <Briefcase size={18} className="text-purple-500" />,
    <Calendar size={18} className="text-green-500" />,
    <BarChart size={18} className="text-orange-500" />,
    <Award size={18} className="text-red-500" />
  ];
  return icons[phaseIndex % icons.length];
};

// Initial data
const initialData = [
  {
    name: "Foundation Skills",
    timeframe: "Months 1-3",
    months: [
      {
        name: "Month 1: Marketing Fundamentals",
        weeks: [
          {
            name: "Weeks 1-2: Marketing Principles",
            tasks: [
              { description: "Complete Hubspot Academy Marketing Course", details: "Focus on core marketing concepts and principles", completed: false },
              { description: "Read 'Marketing Management' by Philip Kotler", details: "At least chapters 1-5 covering fundamentals", completed: false },
              { description: "Learn 4Ps/7Ps of marketing", details: "Product, Price, Place, Promotion, People, Process, Physical Evidence", completed: false },
              { description: "Create a basic marketing plan", details: "For a hypothetical product of your choice", completed: false }
            ]
          },
          {
            name: "Weeks 3-4: Marketing Psychology & Behavioral Economics",
            tasks: [
              { description: "Read 'Influence' by Robert Cialdini", details: "Focus on the 6 principles of persuasion", completed: false },
              { description: "Study consumer psychology concepts", details: "Decision-making biases, motivational triggers", completed: false },
              { description: "Analyze a successful marketing campaign", details: "Identify psychological principles used", completed: false }
            ]
          }
        ]
      },
      {
        name: "Month 2: Audience Research",
        weeks: [
          {
            name: "Weeks 1-2: Market Research Methods",
            tasks: [
              { description: "Complete Google Digital Garage research modules", details: null, completed: false },
              { description: "Learn survey design principles", details: "Question formats, bias prevention, sampling", completed: false },
              { description: "Set up a free SurveyMonkey account", details: "Create a practice customer survey", completed: false },
              { description: "Conduct a small market research study", details: "Gather responses and analyze results", completed: false }
            ]
          },
          {
            name: "Weeks 3-4: Audience Segmentation & Personas",
            tasks: [
              { description: "Learn audience segmentation models", details: "Demographic, psychographic, behavioral, geographic", completed: false },
              { description: "Study jobs-to-be-done framework", details: "Understanding customer motivations and needs", completed: false },
              { description: "Use HubSpot's Persona Creator tool", details: "Create 3 detailed buyer personas for a brand", completed: false }
            ]
          }
        ]
      },
      {
        name: "Month 3: Brand Positioning & Strategic Planning",
        weeks: [
          {
            name: "Weeks 1-2: Brand Fundamentals",
            tasks: [
              { description: "Read 'Building a StoryBrand' by Donald Miller", details: "Learn the StoryBrand framework for messaging", completed: false },
              { description: "Study brand identity components", details: "Voice, values, visual identity, positioning", completed: false },
              { description: "Develop a brand positioning document", details: "Include mission, vision, values, and positioning statement", completed: false }
            ]
          },
          {
            name: "Weeks 3-4: Marketing Strategy",
            tasks: [
              { description: "Learn SWOT analysis methodology", details: "Strengths, Weaknesses, Opportunities, Threats", completed: false },
              { description: "Study competitive analysis frameworks", details: "Porter's Five Forces, competitive positioning map", completed: false },
              { description: "Setup Miro for strategic planning", details: "Learn how to use collaborative planning tools", completed: false },
              { description: "Create a 6-month marketing strategy", details: "For a small business of your choice", completed: false }
            ]
          }
        ]
      }
    ]
  },
  {
    name: "Technical Skills",
    timeframe: "Months 4-6",
    months: [
      {
        name: "Month 4: Website Development",
        weeks: [
          {
            name: "Weeks 1-2: HTML/CSS Basics",
            tasks: [
              { description: "Complete freeCodeCamp HTML/CSS modules", details: "Basic structure, styling, and responsive design", completed: false },
              { description: "Set up Visual Studio Code editor", details: "Install useful extensions for web development", completed: false },
              { description: "Practice with CodePen exercises", details: "Create small components and layouts", completed: false },
              { description: "Build a personal portfolio page", details: "Using HTML/CSS fundamentals", completed: false }
            ]
          },
          {
            name: "Weeks 3-4: Content Management Systems",
            tasks: [
              { description: "Complete WordPress Academy basics", details: "Site setup, content creation, basic customization", completed: false },
              { description: "Learn theme customization", details: "Using WordPress customizer and basic CSS", completed: false },
              { description: "Study essential WordPress plugins", details: "SEO, forms, security, page builders", completed: false },
              { description: "Build a small business website", details: "Using WordPress and Elementor", completed: false }
            ]
          }
        ]
      },
      {
        name: "Month 5: SEO & Analytics",
        weeks: [
          {
            name: "Weeks 1-2: SEO Fundamentals",
            tasks: [
              { description: "Read Moz Beginner's Guide to SEO", details: "All chapters covering core concepts", completed: false },
              { description: "Learn keyword research with free tools", details: "Google Keyword Planner, Ubersuggest, AnswerThePublic", completed: false },
              { description: "Study on-page SEO factors", details: "Meta tags, headings, content optimization, internal linking", completed: false },
              { description: "Conduct a basic SEO audit", details: "Using free tools like Screaming Frog (free version)", completed: false }
            ]
          },
          {
            name: "Weeks 3-4: Web Analytics",
            tasks: [
              { description: "Complete Google Analytics 4 course", details: "GA4 setup, reports, and basic analysis", completed: false },
              { description: "Set up Google Tag Manager", details: "Learn about tags, triggers, and variables", completed: false },
              { description: "Install Hotjar for user behavior", details: "Set up heatmaps and recording sessions", completed: false },
              { description: "Create custom GA4 reports", details: "For a website you have access to", completed: false }
            ]
          }
        ]
      },
      {
        name: "Month 6: Marketing Automation & Data Analysis",
        weeks: [
          {
            name: "Weeks 1-2: Marketing Automation",
            tasks: [
              { description: "Complete HubSpot Email Marketing course", details: "Email fundamentals and automation basics", completed: false },
              { description: "Study lead scoring methodologies", details: "Explicit vs. implicit scoring, implementation", completed: false },
              { description: "Learn customer segmentation strategies", details: "Behavioral, demographic, and engagement-based", completed: false },
              { description: "Set up an email automation sequence", details: "Using Mailchimp or similar free tool", completed: false }
            ]
          },
          {
            name: "Weeks 3-4: Data Analysis for Marketers",
            tasks: [
              { description: "Learn Google Sheets for marketers", details: "Formulas, pivot tables, charts for marketing data", completed: false },
              { description: "Study key marketing metrics", details: "CAC, LTV, conversion rates, ROI calculations", completed: false },
              { description: "Complete Google Data Studio tutorial", details: "Creating visualizations and dashboards", completed: false },
              { description: "Build a marketing dashboard", details: "With key performance metrics", completed: false }
            ]
          }
        ]
      }
    ]
  },
  {
    name: "Content Creation",
    timeframe: "Months 7-9",
    months: [
      {
        name: "Month 7: Copywriting",
        weeks: [
          {
            name: "Weeks 1-2: Copywriting Fundamentals",
            tasks: [
              { description: "Study headline writing techniques", details: "Learn formulas and high-converting styles", completed: false },
              { description: "Learn the AIDA copywriting formula", details: "Attention, Interest, Desire, Action", completed: false },
              { description: "Practice writing benefit-focused copy", details: "Converting features to compelling benefits", completed: false },
              { description: "Write landing page copy for a product", details: "Apply copywriting principles learned", completed: false }
            ]
          },
          {
            name: "Weeks 3-4: Content Marketing",
            tasks: [
              { description: "Study content strategy fundamentals", details: "Content pillars, topics, formats, and distribution", completed: false },
              { description: "Learn content research with BuzzSumo", details: "Finding trending topics and content ideas", completed: false },
              { description: "Create an editorial calendar template", details: "Using Google Sheets or Airtable", completed: false },
              { description: "Develop a 3-month content calendar", details: "For a brand in your chosen niche", completed: false }
            ]
          }
        ]
      },
      {
        name: "Month 8: Visual Design",
        weeks: [
          {
            name: "Weeks 1-2: Design Principles for Marketers",
            tasks: [
              { description: "Complete Canva Design School basics", details: "Layout, typography, color, and visual hierarchy", completed: false },
              { description: "Learn color theory fundamentals", details: "Color psychology, schemes, and application", completed: false },
              { description: "Study typography best practices", details: "Font pairing, readability, hierarchy", completed: false },
              { description: "Create a brand style guide", details: "Colors, fonts, logo usage, imagery guidelines", completed: false }
            ]
          },
          {
            name: "Weeks 3-4: Graphic Design Tools",
            tasks: [
              { description: "Learn basic Photoshop skills", details: "Image editing, resizing, basic compositions", completed: false },
              { description: "Study social media image specifications", details: "Sizes and requirements for each platform", completed: false },
              { description: "Practice creating graphics in Canva", details: "For various marketing channels", completed: false },
              { description: "Design social media templates", details: "Create templates for consistent branding", completed: false }
            ]
          }
        ]
      },
      {
        name: "Month 9: Video & Email Marketing",
        weeks: [
          {
            name: "Weeks 1-2: Video Production",
            tasks: [
              { description: "Study video storytelling principles", details: "Narrative structures, shot composition, pacing", completed: false },
              { description: "Learn basic video editing", details: "Using free tools like DaVinci Resolve", completed: false },
              { description: "Study YouTube optimization", details: "Titles, descriptions, tags, thumbnails", completed: false },
              { description: "Create a 1-minute brand video", details: "Introduction to a product or service", completed: false }
            ]
          },
          {
            name: "Weeks 3-4: Email Marketing",
            tasks: [
              { description: "Study email design best practices", details: "Layout, responsiveness, CTA placement", completed: false },
              { description: "Learn email copywriting techniques", details: "Subject lines, preheaders, body copy, CTAs", completed: false },
              { description: "Study email deliverability factors", details: "Authentication, spam triggers, list hygiene", completed: false },
              { description: "Design a 5-email welcome sequence", details: "For a product or service of your choice", completed: false }
            ]
          }
        ]
      }
    ]
  },
  {
    name: "Social & Paid Media",
    timeframe: "Months 10-12",
    months: [
      {
        name: "Month 10: Social Media Strategy",
        weeks: [
          {
            name: "Weeks 1-2: Platform Strategy",
            tasks: [
              { description: "Study social platform demographics", details: "User bases, behaviors, content preferences", completed: false },
              { description: "Learn social media planning tools", details: "Hootsuite, Buffer, or Later basics", completed: false },
              { description: "Study content pillar methodology", details: "Creating themes and variations for social", completed: false },
              { description: "Create a social media strategy document", details: "For a brand in your chosen niche", completed: false }
            ]
          },
          {
            name: "Weeks 3-4: Social Content Creation",
            tasks: [
              { description: "Learn platform-specific best practices", details: "Content types and formats for each channel", completed: false },
              { description: "Study social copywriting techniques", details: "Hooks, CTAs, hashtag strategies", completed: false },
              { description: "Learn social content batch creation", details: "Planning and creating multiple posts at once", completed: false },
              { description: "Create a month of content", details: "For 2 social media platforms", completed: false }
            ]
          }
        ]
      },
      {
        name: "Month 11: Community Management & Paid Social",
        weeks: [
          {
            name: "Weeks 1-2: Community Building",
            tasks: [
              { description: "Study community building principles", details: "Types, purposes, culture, incentives", completed: false },
              { description: "Learn community engagement tactics", details: "Questions, polls, user-generated content", completed: false },
              { description: "Study moderation guidelines", details: "Rules, conflict management, moderation tools", completed: false },
              { description: "Create a community management playbook", details: "For a brand community", completed: false }
            ]
          },
          {
            name: "Weeks 3-4: Paid Social Advertising",
            tasks: [
              { description: "Complete Facebook Blueprint basics", details: "Ad account structure, formats, targeting", completed: false },
              { description: "Learn social ad creative best practices", details: "Images, videos, copy that converts", completed: false },
              { description: "Study audience targeting options", details: "Interest, behavior, custom, lookalike audiences", completed: false },
              { description: "Create and launch a small social ad", details: "With minimal budget ($50-100) if possible", completed: false }
            ]
          }
        ]
      },
      {
        name: "Month 12: Paid Advertising & Optimization",
        weeks: [
          {
            name: "Weeks 1-2: Google Ads",
            tasks: [
              { description: "Complete Google Ads fundamentals", details: "Account structure, campaign types, bidding", completed: false },
              { description: "Learn search keyword research", details: "Match types, negative keywords, organization", completed: false },
              { description: "Study ad copywriting for search", details: "Headlines, descriptions, extensions", completed: false },
              { description: "Set up a small Google Ads campaign", details: "With minimal budget ($50-100) if possible", completed: false }
            ]
          },
          {
            name: "Weeks 3-4: Performance Optimization",
            tasks: [
              { description: "Learn A/B testing methodology", details: "Hypothesis formation, sample sizes, analysis", completed: false },
              { description: "Study conversion rate optimization", details: "Landing page elements, forms, CTAs", completed: false },
              { description: "Learn user behavior analysis", details: "Using heatmaps, recordings, and funnels", completed: false },
              { description: "Run a split test on a landing page", details: "Using Google Optimize or similar", completed: false }
            ]
          }
        ]
      }
    ]
  },
  {
    name: "Advanced Skills",
    timeframe: "Months 13-15",
    months: [
      {
        name: "Month 13: Growth Hacking",
        weeks: [
          {
            name: "Weeks 1-2: Growth Frameworks",
            tasks: [
              { description: "Study the AARRR pirate metrics", details: "Acquisition, Activation, Retention, Referral, Revenue", completed: false },
              { description: "Learn ICE prioritization framework", details: "Impact, Confidence, Ease scoring", completed: false },
              { description: "Study rapid experimentation methods", details: "Testing cycles, minimum viable tests", completed: false },
              { description: "Design a growth experiment", details: "For user acquisition or activation", completed: false }
            ]
          },
          {
            name: "Weeks 3-4: Virality & Referral Marketing",
            tasks: [
              { description: "Study viral loop mechanics", details: "Triggers, actions, rewards, and network effects", completed: false },
              { description: "Learn referral program design", details: "Incentive structures, tracking, optimization", completed: false },
              { description: "Research successful referral programs", details: "Analyze case studies of effective programs", completed: false },
              { description: "Design a referral program", details: "For a product or service of your choice", completed: false }
            ]
          }
        ]
      },
      {
        name: "Month 14: Marketing Attribution & Analytics",
        weeks: [
          {
            name: "Weeks 1-2: Advanced Analytics",
            tasks: [
              { description: "Study advanced GA4 features", details: "Custom dimensions, events, audiences", completed: false },
              { description: "Learn behavioral analysis", details: "User paths, cohort analysis, retention", completed: false },
              { description: "Study funnel visualization techniques", details: "Identifying and fixing drop-off points", completed: false },
              { description: "Implement advanced tracking", details: "For a marketing funnel or website", completed: false }
            ]
          },
          {
            name: "Weeks 3-4: Attribution Models",
            tasks: [
              { description: "Learn attribution model types", details: "First-click, last-click, linear, position-based, etc.", completed: false },
              { description: "Study multi-touch attribution", details: "Customer journey mapping across channels", completed: false },
              { description: "Learn about incrementality testing", details: "Measuring true impact of marketing efforts", completed: false },
              { description: "Create an attribution model", details: "For a multi-channel marketing campaign", completed: false }
            ]
          }
        ]
      },
      {
        name: "Month 15: CRM & Customer Journey",
        weeks: [
          {
            name: "Weeks 1-2: Customer Journey Mapping",
            tasks: [
              { description: "Study journey mapping methodology", details: "Touchpoints, emotions, opportunities, pain points", completed: false },
              { description: "Learn customer journey tools", details: "Miro, Lucidchart, or Smaply basics", completed: false },
              { description: "Study touchpoint analysis", details: "Identifying key moments of truth", completed: false },
              { description: "Create a detailed customer journey map", details: "For a product or service with pain points", completed: false }
            ]
          },
          {
            name: "Weeks 3-4: CRM & Retention Marketing",
            tasks: [
              { description: "Learn CRM system basics", details: "HubSpot CRM or similar platform", completed: false },
              { description: "Study lifecycle marketing", details: "Strategies for each customer lifecycle stage", completed: false },
              { description: "Learn churn analysis and prevention", details: "Predicting and reducing customer churn", completed: false },
              { description: "Design a customer retention program", details: "With specific tactics and measurements", completed: false }
            ]
          }
        ]
      }
    ]
  }
];

ReactDOM.createRoot(document.getElementById('root')).render(<FullStackMarketerTracker />);
