import { useTranslation } from 'react-i18next'
import { Link } from 'react-router'
import PageHero from '../../components/PageHero'
import { SOCIAL_LINKS } from '../../content/socialLinks'

const lanes = [
  { key: 'learning', icon: '↗', title: { en: 'Learning resources', ar: 'مصادر للتعلّم' }, text: { en: 'Guides, courses and useful material to help you take the next step.', ar: 'شروحات وكورسات ومصادر تساعدك تاخد الخطوة اللي بعدها.' } },
  { key: 'programs', icon: '◎', title: { en: 'Programs & competitions', ar: 'برامج ومسابقات' }, text: { en: 'Programs, challenges and competitions worth keeping an eye on.', ar: 'برامج وتحديات ومسابقات ممكن تفتحلك فرص جديدة.' } },
  { key: 'community', icon: '✦', title: { en: 'Community opportunities', ar: 'فرص مجتمعية' }, text: { en: 'Events, calls for participation and ways to contribute with HACKTIVATORS.', ar: 'فعاليات ودعوات للمشاركة وفرص تساهم بيها مع HACKTIVATORS.' } },
]
export default function OpportunitiesPage() {
  const { t, i18n } = useTranslation()
  const isArabic = i18n.language === 'ar'
  return <>
    <PageHero eyebrow={t('opportunities.eyebrow')} title={t('opportunities.title')} description={t('opportunities.description')} image="/assets/story-world.webp" visualImage="/assets/orbit-launch-wide.webp" visualMeta={isArabic ? 'مساحة لاكتشاف الجديد' : 'A SPACE TO DISCOVER'} visualLabel={isArabic ? 'باب جديد ممكن يفتح' : 'A NEW DOOR CAN OPEN'} index="08" variant="opportunities" />
    <section className="container section opportunities-section opportunities-page-v2">
      <div className="opportunities-intro"><span className="eyebrow"><i />{isArabic ? 'خلي عينك مفتوحة' : 'KEEP AN EYE OUT'}</span><h2>{isArabic ? 'الفرصة الصح ساعات بتبدأ بمعلومة وصلت في وقتها.' : 'Sometimes, the right opportunity starts with the right information.'}</h2><p>{isArabic ? 'بنجهز المساحة دي عشان نجمع فيها الحاجات المفيدة بدل ما تضيع وسط البوستات. أي فرصة هتظهر هنا بعد مراجعة تفاصيلها ومواعيدها ومصدرها.' : 'We are building this space to collect useful opportunities instead of letting them disappear in a feed. Every listing will be checked for its details, dates and source before it appears here.'}</p></div>
      <div className="opportunity-lanes">{lanes.map((lane, index) => <article className="opportunity-lane" key={lane.key}><div className="opportunity-lane-top"><span>0{index + 1} / 03</span><b>{lane.icon}</b></div><h3>{lane.title[isArabic ? 'ar' : 'en']}</h3><p>{lane.text[isArabic ? 'ar' : 'en']}</p><span className="opportunity-lane-status">{isArabic ? 'تحديثات قريبًا' : 'UPDATES COMING'}</span></article>)}</div>
      <div className="opportunities-empty-panel"><div className="opportunity-orbit"><span>↗</span></div><div><span className="eyebrow">{isArabic ? 'لوحة الفرص' : 'OPPORTUNITY BOARD'}</span><h2>{t('opportunities.note')}</h2><p>{isArabic ? 'لحد ما نضيف فرص موثقة، تقدر تتابع قنواتنا عشان توصلك الإعلانات أول بأول.' : 'Until verified listings are added, follow our channels to catch new announcements as they are published.'}</p><div className="opportunity-social-links">{SOCIAL_LINKS.map(item => <a key={item.id} href={item.url} target="_blank" rel="noreferrer">{item.label} ↗</a>)}</div></div></div>
      <div className="opportunities-bottom-link"><Link to="/join">{isArabic ? 'عندك فرصة حابب تشاركها؟ تواصل معانا' : 'Have an opportunity to share? Get in touch'} <b>↗</b></Link></div>
    </section>
  </>
}
