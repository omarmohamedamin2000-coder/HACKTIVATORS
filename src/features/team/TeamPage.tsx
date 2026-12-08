import { useTranslation } from 'react-i18next'
import PageHero from '../../components/PageHero'
import {
  TEAM_DEPARTMENTS,
  TEAM_LEADERSHIP,
  TEAM_PEOPLE,
  TEAM_RULES,
  getPerson,
} from '../../content/team'

function initials(name: string) {
  return name.trim().split(/\s+/).slice(0, 2).map((part) => part[0]).join('').toUpperCase()
}

export default function TeamPage() {
  const { t, i18n } = useTranslation()
  const lang = i18n.language === 'ar' ? 'ar' : 'en'
  const isArabic = lang === 'ar'
  const nameOf = (id: string) => getPerson(id)?.name[lang] ?? id
  const coreDepartments = TEAM_DEPARTMENTS.filter((department) => department.tier === 'core')
  const supportDepartments = TEAM_DEPARTMENTS.filter((department) => department.tier === 'support')

  const personChip = (id: string, index: number) => {
    const name = nameOf(id)
    return <span className="team-person-chip" key={`${id}-${index}`}><i>{initials(name)}</i>{name}</span>
  }

  return <>
    <PageHero eyebrow={t('team.eyebrow')} title={t('team.title')} description={t('team.description')} image="/assets/story-world.webp" visualImage="/assets/hacktivators-emblem.png" visualFit="contain" visualMeta={lang === 'ar' ? 'الناس اللي ورا الاسم' : 'THE PEOPLE BEHIND THE NAME'} visualLabel={lang === 'ar' ? 'كل دور بيكمل التاني' : 'EVERY ROLE CONNECTS'} index="06" variant="team" />
    <section className="container section team-page-layout">
      <div className="team-overview-stats">
        <div><strong>{TEAM_PEOPLE.length.toString().padStart(2, '0')}</strong><span>{t('team.statsMembers')}</span></div>
        <div><strong>{TEAM_DEPARTMENTS.length.toString().padStart(2, '0')}</strong><span>{t('team.statsDepartments')}</span></div>
        <div><strong>{coreDepartments.length.toString().padStart(2, '0')}</strong><span>{t('team.statsCore')}</span></div>
      </div>

      <div className="team-leadership-grid">
        <article className="team-leader-card founder-card">
          <div className="team-leader-mark">C<span>.</span></div>
          <div className="team-leader-copy">
            <span className="eyebrow">{t('team.founder')}</span>
            <h2>{nameOf(TEAM_LEADERSHIP.founderId)}</h2>
            <p>{t('team.founderText')}</p>
          </div>
          <span className="team-leader-index">01 / FOUNDER</span>
        </article>
        <article className="team-leader-card co-leader-card">
          <div className="team-leader-mark">OM<span>.</span></div>
          <div className="team-leader-copy">
            <span className="eyebrow">{t('team.coLeader')}</span>
            <h2>{nameOf(TEAM_LEADERSHIP.coLeaderId)}</h2>
            <p>{t('team.coLeaderText')}</p>
          </div>
          <span className="team-leader-index">02 / LEADERSHIP</span>
        </article>
      </div>

      <section className="team-constellation-section" aria-label={isArabic ? 'خريطة أقسام الفريق' : 'Team department map'}>
        <div className="team-constellation-heading">
          <span className="eyebrow"><i />{isArabic ? 'كلنا متصلين' : 'CONNECTED BY ONE PURPOSE'}</span>
          <p>{isArabic ? 'اختار أي قسم عشان توصل لتفاصيله ومسؤولياته.' : 'Choose a department to jump to its people and responsibilities.'}</p>
        </div>
        <div className="team-constellation" dir="ltr">
          <svg viewBox="0 0 1000 320" preserveAspectRatio="none" aria-hidden="true">
            <defs><linearGradient id="teamNetGradient" x1="0" x2="1"><stop offset="0" stopColor="#18d9ff" stopOpacity=".12"/><stop offset=".52" stopColor="#9161ed" stopOpacity=".7"/><stop offset="1" stopColor="#f5c65b" stopOpacity=".24"/></linearGradient></defs>
            <path d="M70 170 C190 30 310 55 500 160 S790 280 930 120" fill="none" stroke="url(#teamNetGradient)" strokeWidth="2"/>
            <path d="M70 170 C220 300 360 280 500 160 S780 25 930 120" fill="none" stroke="#18d9ff" strokeOpacity=".18" strokeDasharray="4 10"/>
            <path d="M500 160 L500 18 M500 160 L500 304" stroke="#18d9ff" strokeOpacity=".13" strokeDasharray="3 9"/>
          </svg>
          <div className="team-constellation-core"><img src="/assets/hacktivators-emblem.png" alt=""/><span>HACKTIVATORS</span></div>
          {TEAM_DEPARTMENTS.map((department, index) => {
            const positions = [
              { left: '8%', top: '49%' }, { left: '23%', top: '18%' }, { left: '37%', top: '76%' },
              { left: '50%', top: '14%' }, { left: '64%', top: '76%' }, { left: '78%', top: '19%' }, { left: '92%', top: '49%' },
            ]
            return <a key={department.id} href={`#department-${department.id}`} className={`team-constellation-node ${department.tier}`} style={positions[index]}>
              <i>{String(index + 1).padStart(2, '0')}</i><strong dir={lang === 'ar' ? 'rtl' : 'ltr'}>{department.name[lang]}</strong><small>{department.tier === 'core' ? (lang === 'ar' ? 'أساسي' : 'CORE') : (lang === 'ar' ? 'مساند' : 'SUPPORT')}</small>
            </a>
          })}
        </div>
      </section>

      <section className="team-roster-section">
        <div className="team-section-heading">
          <div><span className="eyebrow"><i />{t('team.executiveEyebrow')}</span><h2>{t('team.executiveTitle')}</h2></div>
          <p>{t('team.executiveText')}</p>
        </div>
        <div className="team-roster-panel">
          {TEAM_LEADERSHIP.executiveIds.map(personChip)}
        </div>
        <div className="team-spokespeople-note"><span className="eyebrow">{t('team.spokespeople')}</span><p>{TEAM_LEADERSHIP.spokespersonIds.map((id) => nameOf(id)).join(lang === 'ar' ? ' · ' : ' · ')}</p></div>
      </section>

      <section className="team-roster-section">
        <div className="team-section-heading">
          <div><span className="eyebrow"><i />{t('team.coreEyebrow')}</span><h2>{t('team.coreTitle')}</h2></div>
          <p>{t('team.coreDescription')}</p>
        </div>
        <div className="team-department-grid">
          {coreDepartments.map((department, index) => (
            <article className="team-department-card" id={`department-${department.id}`} key={department.id}>
              <div className="team-department-top"><span>{String(index + 1).padStart(2, '0')} / CORE</span><b>{department.id === 'programming' ? '{ }' : department.id === 'design' ? '✳' : department.id === 'media' ? '◉' : '⌕'}</b></div>
              <h3>{department.name[lang]}</h3>
              <div className="team-department-lead"><span>{t('team.departmentLead')}</span><strong>{department.leadId ? nameOf(department.leadId) : t('team.leadPending')}</strong></div>
              <div className="team-member-list">{department.memberIds.map(personChip)}</div>
              {department.branches && <div className="team-branches">
                {department.branches.map((branch) => <div className="team-branch" key={branch.id}>
                  <span>{branch.name[lang]}</span><strong>{t('team.branchLead')}: {nameOf(branch.leadId)}</strong>
                </div>)}
              </div>}
              {!department.leadId && <span className="team-pending-note">{t('team.leaderToBeAssigned')}</span>}
            </article>
          ))}
        </div>
        <p className="team-rule-inline">{TEAM_RULES[0][lang]}</p>
      </section>

      <section className="team-roster-section">
        <div className="team-section-heading">
          <div><span className="eyebrow"><i />{t('team.supportEyebrow')}</span><h2>{t('team.supportTitle')}</h2></div>
          <p>{t('team.supportDescription')}</p>
        </div>
        <div className="team-department-grid support-grid">
          {supportDepartments.map((department, index) => (
            <article className="team-department-card support-card" id={`department-${department.id}`} key={department.id}>
              <div className="team-department-top"><span>{String(index + 1).padStart(2, '0')} / SUPPORT</span><b>✧</b></div>
              <h3>{department.name[lang]}</h3>
              <div className="team-department-lead"><span>{t('team.departmentLead')}</span><strong>{department.leadId ? nameOf(department.leadId) : t('team.leadPending')}</strong></div>
              <div className="team-member-list">{department.memberIds.map(personChip)}</div>
              {!department.leadId && <span className="team-pending-note">{t('team.leaderToBeAssigned')}</span>}
            </article>
          ))}
        </div>
      </section>

      <section className="team-rules-panel">
        <span className="eyebrow"><i />{t('team.howWeWork')}</span>
        <h2>{t('team.rulesTitle')}</h2>
        <div className="team-rules-grid">
          {TEAM_RULES.map((rule, index) => <article className="team-rule-card" key={index}><b>0{index + 1}</b><p>{rule[lang]}</p></article>)}
        </div>
      </section>
    </section>
  </>
}
