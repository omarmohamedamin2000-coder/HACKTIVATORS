import { useTranslation } from 'react-i18next'
import { Link } from 'react-router'
import { motion } from 'motion/react'
import PageHero from '../../components/PageHero'
import SectionHeading from '../../components/SectionHeading'

const fields = [
  { key: 'programming', number: '01', symbol: '</>', tone: 'cyan', route: '/learning' },
  { key: 'design', number: '02', symbol: '✳', tone: 'violet', route: '/learning' },
  { key: 'education', number: '03', symbol: '↗', tone: 'gold', route: '/activities' },
  { key: 'community', number: '04', symbol: '◎', tone: 'blue', route: '/team' },
]
export default function AboutPage() {
  const { t, i18n } = useTranslation()
  const isArabic = i18n.language === 'ar'
  return <>
    <PageHero eyebrow={t('about.eyebrow')} title={t('about.title')} description={t('about.description')} image="/assets/orbit-launch-wide.webp" visualImage="/assets/hacktivators-emblem.png" visualFit="contain" visualMeta={isArabic ? 'الفكرة اللي بتجمعنا' : 'THE IDEA THAT CONNECTS US'} visualLabel={isArabic ? 'مجتمع واحد ومسارات كتير' : 'ONE COMMUNITY / MANY PATHS'} index="03" variant="about" />
    <section className="container section about-manifesto">
      <div className="about-manifesto-visual">
        <img src="/assets/hacktivators-emblem.png" alt="HACKTIVATORS emblem" loading="lazy" />
        <span className="about-manifesto-ring ring-one" /><span className="about-manifesto-ring ring-two" />
        <small>H / COMMUNITY / IMPACT</small>
      </div>
      <div className="about-manifesto-copy">
        <span className="eyebrow"><i />{isArabic ? 'الفكرة اللي بتجمعنا' : 'THE IDEA THAT CONNECTS US'}</span>
        <h2>{isArabic ? 'إحنا مش بنعلّم مجال وبس… إحنا بنفتح باب.' : 'We do more than introduce a subject. We open a door.'}</h2>
        <p>{isArabic ? 'ممكن تكون أول مرة تسمع عن Python، أو تمسك Canva وتكتشف إن عندك عين للتصميم، أو تعرف إنك تقدر تعمل موقع بنفسك. اللحظات الصغيرة دي هي اللي بنحاول نخلقها: مساحة آمنة للتجربة، والسؤال، والغلط، والتعلّم من بعض.' : 'Maybe it is the first time you hear about Python, open Canva and discover an eye for design, or realise you can make a website yourself. We want to create more of those first moments: a space to experiment, ask, make mistakes and learn together.'}</p>
        <div className="about-manifesto-tags"><span>LEARN TOGETHER</span><span>BUILD WITH PURPOSE</span><span>PASS IT FORWARD</span></div>
      </div>
    </section>
    <section className="container section field-section">
      <SectionHeading eyebrow={isArabic ? 'المساحات اللي بنشتغل فيها' : 'WHERE WE PUT OUR ENERGY'} title={t('home.pillars')} description={isArabic ? 'كل مجال له طريقته، لكن كلهم بيتقابلوا عند نفس الفكرة: نخلي المعرفة أقرب، والتجربة متاحة لناس أكتر.' : 'Each field has its own language, but they meet around the same idea: make knowledge more accessible and give more people room to try.'} />
      <div className="field-grid">
        {fields.map((field, index) => <motion.article className={`field-card ${field.tone} field-card-rich`} key={field.key} initial={{ opacity: 0, y: 24 }} whileInView={{ opacity: 1, y: 0 }} viewport={{ once: true, amount: .18 }} transition={{ duration: .55, delay: index * .07 }}>
          <div className="field-card-top"><span>{field.number} / 04</span><b>{field.symbol}</b></div>
          <h2>{t(`about.${field.key}`)}</h2><p>{t(`about.${field.key}Text`)}</p>
          <Link to={field.route} className="field-card-link">{isArabic ? 'اكتشف أكتر' : 'Explore more'} <span>↗</span></Link>
          <span className="field-trace" />
        </motion.article>)}
      </div>
    </section>
    <section className="container about-process-band">
      <div><span className="eyebrow"><i />{isArabic ? 'طريقتنا ببساطة' : 'HOW WE MOVE FORWARD'}</span><h2>{isArabic ? 'نتعلم، نجرب، نشارك… ونبدأ من جديد.' : 'Learn. Try. Share. Then start again.'}</h2></div>
      <Link to="/story" className="about-process-link">{isArabic ? 'اقرأ حكايتنا' : 'Read our story'} <span>↗</span></Link>
    </section>
  </>
}
