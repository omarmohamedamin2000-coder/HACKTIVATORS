import { useTranslation } from 'react-i18next'
import { Link } from 'react-router'
import PageHero from '../../components/PageHero'
import { APPLICATION_FORM_URL, SOCIAL_LINKS } from '../../content/socialLinks'

export default function JoinPage() {
  const { t, i18n } = useTranslation()
  const isArabic = i18n.language === 'ar'
  const steps = isArabic ? [
    { n: '01', title: 'اتعرف علينا', text: 'شوف إحنا بنشتغل في إيه، وإيه الأقسام اللي ممكن تلاقي نفسك فيها.' },
    { n: '02', title: 'املأ الاستمارة', text: 'احكيلنا عن نفسك واهتماماتك والمجال اللي حابب تساهم فيه.' },
    { n: '03', title: 'خليك متابع', text: 'تابع قنواتنا عشان تعرف أي تحديث بخصوص التقديم والخطوات الجاية.' },
  ] : [
    { n: '01', title: 'Get to know us', text: 'Explore what we do and the departments where you might find your place.' },
    { n: '02', title: 'Fill in the application', text: 'Tell us about yourself, your interests and how you would like to contribute.' },
    { n: '03', title: 'Stay connected', text: 'Follow our channels for updates about applications and next steps.' },
  ]
  return <>
    <PageHero eyebrow={t('join.eyebrow')} title={t('join.title')} description={t('join.description')} image="/assets/launch-scene-wide.webp" visualImage="/assets/hacktivators-emblem.png" visualFit="contain" visualMeta={isArabic ? 'الفصل الجاي' : 'THE NEXT CHAPTER'} visualLabel={isArabic ? 'مكانك ممكن يكون معانا' : 'THERE IS A PLACE FOR YOU'} index="09" variant="join" />
    <section className="container section join-page-section join-page-v2">
      <div className="join-main-card"><div className="join-main-card-copy"><span className="eyebrow"><i />{t('join.areas')}</span><h2>{t('join.areasText')}</h2><p>{t('join.note')}</p><a className="join-application-button" href={APPLICATION_FORM_URL} target="_blank" rel="noreferrer">{t('join.apply')} <span>↗</span></a></div><div className="join-main-card-art"><img src="/assets/hacktivators-emblem.png" alt="" /><span>BE PART OF THE NEXT CHAPTER</span></div></div>
      <div className="join-steps-grid">{steps.map(step => <article className="join-step-card" key={step.n}><span>{step.n}</span><h3>{step.title}</h3><p>{step.text}</p></article>)}</div>
      <div className="join-detail-row"><div><span className="eyebrow">{isArabic ? 'لسه بتتعرف علينا؟' : 'STILL GETTING TO KNOW US?'}</span><h2>{isArabic ? 'شوف الناس اللي ورا الاسم.' : 'Meet the people behind the name.'}</h2><p>{isArabic ? 'تقدر تشوف القيادة والأقسام وطريقة تنظيم الشغل قبل ما تقدم.' : 'Explore the leadership, departments and how the team works before applying.'}</p><Link to="/team">{isArabic ? 'اتعرف على الفريق' : 'Meet the team'} <b>↗</b></Link></div><div className="join-social-panel"><span className="eyebrow">{isArabic ? 'تابع رحلتنا' : 'FOLLOW OUR JOURNEY'}</span>{SOCIAL_LINKS.map(item => <a key={item.id} href={item.url} target="_blank" rel="noreferrer">{item.label}<span>↗</span></a>)}</div></div>
    </section>
  </>
}
