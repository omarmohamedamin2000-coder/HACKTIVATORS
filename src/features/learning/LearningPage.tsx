import { useTranslation } from 'react-i18next'
import { Link } from 'react-router'
import { motion } from 'motion/react'
import PageHero from '../../components/PageHero'

const courses = [
  { key: 'canva', symbol: '✳', number: '01', color: 'cyan', instructors: { en: 'Lojain Abdelhamid', ar: 'لجين عبد الحميد' }, description: { en: 'Start with visual thinking, layouts and turning simple ideas into clear designs.', ar: 'بداية مع التفكير البصري، وترتيب العناصر، وتحويل الأفكار البسيطة لتصميم واضح.' } },
  { key: 'python', symbol: '{ }', number: '02', color: 'violet', instructors: { en: 'Alya Hesham & Aseel Ahmed', ar: 'عليا هشام وأسيل أحمد' }, description: { en: 'A first step into programming logic, problem-solving and writing code.', ar: 'أول خطوة في منطق البرمجة، وحل المشكلات، وكتابة الكود.' } },
  { key: 'web', symbol: '</>', number: '03', color: 'gold', instructors: { en: 'Selina Ahmed & Salwa Mohamed', ar: 'سيلينا أحمد وسلوى محمد' }, description: { en: 'Discover how websites are structured and how a page comes to life.', ar: 'اكتشف المواقع بتتكوّن من إيه، وإزاي الصفحة بتتحول لتجربة حقيقية.' } },
]
export default function LearningPage() {
  const { t, i18n } = useTranslation()
  const lang = i18n.language === 'ar' ? 'ar' : 'en'
  const isArabic = lang === 'ar'
  return <>
    <PageHero eyebrow={t('learning.eyebrow')} title={t('learning.title')} description={t('learning.description')} image="/assets/orbit-launch-wide.webp" visualImage="/assets/first-online-announcement.webp" visualMeta={isArabic ? 'أول المسارات التعليمية' : 'THE FIRST LEARNING PATHS'} visualLabel={isArabic ? 'ابدأ من فضولك' : 'START WITH CURIOSITY'} index="07" variant="learning" />
    <section className="container section learning-section learning-page-v2">
      <div className="learning-intro-row"><div><span className="eyebrow"><i />{isArabic ? 'أول أبواب اتفتحت' : 'THE FIRST DOORS WE OPENED'}</span><h2>{isArabic ? 'كل بداية محتاجة حد يقولك: جرّب.' : 'Every beginning needs someone to say: give it a try.'}</h2></div><p>{isArabic ? 'المجالات دي كانت جزء من أول إعلان تعليمي للمجتمع. بنعرضها هنا كمسارات تأسيسية من تاريخنا، ومش بنعلن عن تسجيل مفتوح في الوقت الحالي.' : 'These fields were part of the community’s first learning announcement. They are presented as foundational paths from our story; enrollment is not currently being announced here.'}</p></div>
      <div className="learning-grid learning-grid-v2">{courses.map((course, index) => <motion.article className={`learning-card learning-card-v2 ${course.color}`} key={course.key} initial={{ opacity: 0, y: 24 }} whileInView={{ opacity: 1, y: 0 }} viewport={{ once: true, amount: .15 }} transition={{ duration: .55, delay: index * .08 }}><div className="learning-card-top"><span>{course.number} / FOUNDATION</span><b>{course.symbol}</b></div><div className="learning-number">{t(`learning.${course.key}`)}</div><h2>{course.description[lang]}</h2><div className="learning-instructor"><span>{isArabic ? 'مع/ة' : 'WITH'}</span><strong>{course.instructors[lang]}</strong></div><span className="learning-status">{isArabic ? 'من المسارات الأولى' : 'FROM OUR FIRST PATHS'}</span></motion.article>)}</div>
      <div className="learning-next-step"><div><span className="eyebrow">{isArabic ? 'حابب تبدأ؟' : 'READY TO START?'}</span><h2>{isArabic ? 'تابع إعلاناتنا عشان تعرف فرص التعلم الجديدة.' : 'Follow our updates for the next learning opportunity.'}</h2></div><Link to="/join">{isArabic ? 'انضم للمجتمع' : 'Join the community'} <b>↗</b></Link></div>
    </section>
  </>
}
