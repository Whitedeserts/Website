export type LeadershipRole = {
  role: string;
  organization: string;
  period: string;
  focus: string;
  summary: string;
};

// Ordered from most recent to oldest.
export const leadershipRoles: LeadershipRole[] = [
  {
    role: 'Service Committee Lead',
    organization: 'The Graduate College, University of Calgary',
    period: '2020–2022',
    focus: 'Community service',
    summary:
      'Led volunteer initiatives supporting immigrants and people experiencing homelessness, and coordinated river and pathway clean-ups.',
  },
  {
    role: 'My GradSkills Leader Ambassador',
    organization: 'University of Calgary',
    period: '2015–2019',
    focus: 'Mentorship',
    summary:
      'Connected graduate students with professional development resources, training opportunities and campus supports.',
  },
  {
    role: 'Chair, Finance Committee',
    organization: 'The Graduate College, University of Calgary',
    period: '2017–2018',
    focus: 'Governance',
    summary:
      'Developed budgets and financial policies for student committee operations and led fundraising initiatives.',
  },
  {
    role: 'Vice President, Student Life',
    organization: 'Department of Geography, University of Calgary',
    period: '2016–2018',
    focus: 'Academic community',
    summary:
      'Organized academic and social programming, including a weekly lunch-and-talk lecture series that brought people together to share ideas.',
  },
  {
    role: 'President, Egyptian Student Association',
    organization: 'University of Calgary',
    period: '2016–2017',
    focus: 'Student leadership',
    summary:
      'Led the Executive Council, coordinated social and academic events, and managed communications through social media and campus outreach.',
  },
  {
    role: 'Vice President, Student Life',
    organization: 'Students Union, Beni-Suef University',
    period: '2005–2007',
    focus: 'Student advocacy',
    summary:
      'Planned social and sports activities and advocated for student well-being and mental health awareness across campus.',
  },
];
