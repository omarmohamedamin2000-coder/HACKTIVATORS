export type LocalizedText = { en: string; ar: string }
export type TeamPerson = { id: string; name: LocalizedText }
export type TeamBranch = { id: string; name: LocalizedText; leadId: string; memberIds: string[] }
export type TeamDepartment = {
  id: string
  name: LocalizedText
  tier: 'core' | 'support'
  leadId?: string
  memberIds: string[]
  branches?: TeamBranch[]
}

const people: TeamPerson[] = [
  { id: 'celia', name: { en: 'Celia', ar: 'سيليا' } },
  { id: 'omar-mostafa', name: { en: 'Omar Mostafa', ar: 'عمر مصطفى' } },
  { id: 'adam', name: { en: 'Adam', ar: 'آدم' } },
  { id: 'yassin', name: { en: 'Yassin', ar: 'ياسين' } },
  { id: 'hena', name: { en: 'Hena', ar: 'هنا' } },
  { id: 'lamar', name: { en: 'Lamar', ar: 'لمار' } },
  { id: 'salin', name: { en: 'Salin', ar: 'سالين' } },
  { id: 'salma', name: { en: 'Salma', ar: 'سلمى' } },
  { id: 'youssef', name: { en: 'Youssef', ar: 'يوسف' } },
  { id: 'omar-mohamed', name: { en: 'Omar Mohamed', ar: 'عمر محمد' } },
  { id: 'logi', name: { en: 'Logi', ar: 'لوجي' } },
  { id: 'sajda', name: { en: 'Sajda', ar: 'سجدة' } },
]

export const TEAM_PEOPLE = people
export const getPerson = (id: string) => people.find((person) => person.id === id)

export const TEAM_LEADERSHIP = {
  founderId: 'celia',
  coLeaderId: 'omar-mohamed',
  executiveIds: ['celia', 'omar-mostafa', 'omar-mohamed', 'hena', 'youssef'],
  spokespersonIds: ['celia', 'omar-mostafa', 'omar-mohamed', 'hena', 'youssef'],
}

export const TEAM_DEPARTMENTS: TeamDepartment[] = [
  {
    id: 'programming', tier: 'core', name: { en: 'Programming', ar: 'البرمجة' }, leadId: 'omar-mostafa',
    memberIds: ['celia', 'omar-mostafa', 'adam', 'yassin'],
  },
  {
    id: 'design', tier: 'core', name: { en: 'Design', ar: 'الديزاين' }, leadId: 'hena',
    memberIds: ['hena', 'lamar', 'salin', 'salma'],
  },
  {
    id: 'media', tier: 'core', name: { en: 'Media', ar: 'الميديا' },
    memberIds: ['youssef', 'omar-mohamed', 'salma', 'logi'],
  },
  {
    id: 'research', tier: 'core', name: { en: 'Research', ar: 'الريسرش' },
    memberIds: ['lamar', 'salin', 'omar-mohamed'],
    branches: [
      { id: 'research-branch', name: { en: 'Research Branch', ar: 'فرع الريسرش' }, leadId: 'lamar', memberIds: ['lamar', 'salin', 'omar-mohamed'] },
      { id: 'ideas-branch', name: { en: 'New Ideas Branch', ar: 'فرع الأفكار الجديدة' }, leadId: 'salin', memberIds: ['lamar', 'salin', 'omar-mohamed'] },
    ],
  },
  {
    id: 'training', tier: 'support', name: { en: 'Training', ar: 'التدريب' }, leadId: 'youssef',
    memberIds: ['celia', 'omar-mostafa', 'salin', 'hena', 'yassin', 'youssef'],
  },
  {
    id: 'organization', tier: 'support', name: { en: 'Organization', ar: 'التنظيم' }, leadId: 'sajda',
    memberIds: ['sajda', 'logi', 'adam'],
  },
  {
    id: 'evaluation-secretariat', tier: 'support', name: { en: 'Evaluation & Secretariat', ar: 'التقييم وأمانة السر' },
    memberIds: ['lamar', 'omar-mostafa', 'hena'],
  },
]

export const TEAM_RULES: LocalizedText[] = [
  { en: 'Each member may be assigned to a maximum of two core departments. Training, Organization, and Evaluation & Secretariat are additional teams and do not count toward that limit.', ar: 'كل عضو ممكن يكون في قسمين أساسيين بحد أقصى. أقسام التدريب والتنظيم والتقييم وأمانة السر أقسام إضافية ومش محسوبة ضمن الحد ده.' },
  { en: 'During events, members outside Training and Organization are assigned to either event support/organization or explaining and delivering activities.', ar: 'وقت الفعاليات، الأعضاء اللي مش في قسمي التدريب أو التنظيم بيشاركوا يا في التنظيم والمساعدة، يا في الشرح وتقديم الأنشطة.' },
  { en: 'The structure can change as the team grows, and it is reviewed every three months.', ar: 'التقسيمة ممكن تتغير مع زيادة عدد الأعضاء، وبيتم مراجعتها كل ٣ شهور.' },
]
