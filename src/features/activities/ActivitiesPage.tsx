import { useMemo, useState } from 'react'
import { useTranslation } from 'react-i18next'
import { motion, AnimatePresence } from 'motion/react'
import { Link } from 'react-router'
import PageHero from '../../components/PageHero'
import { EVENTS } from '../../content/events'

export default function ActivitiesPage() {
  const { t, i18n } = useTranslation()
  const [filter, setFilter] = useState('all')
  const isArabic = i18n.language === 'ar'
  const items = useMemo(() => [
    { id: 'first-online', type: 'online', title: isArabic ? 'أول إعلان للكورسات الأونلاين' : 'The first online learning announcement', date: isArabic ? '5 يونيو' : 'June 5', place: isArabic ? 'أونلاين' : 'Online', body: isArabic ? 'البداية كانت بثلاثة أبواب للتجربة: Canva للتصميم، وPython للبرمجة، وWeb Development لبناء المواقع. الإعلان استهدف طلبة من رابعة ابتدائي لتالتة إعدادي.' : 'The first announcement introduced three ways to begin: Canva for design, Python for programming, and Web Development for building websites. It was aimed at students from Grade 4 primary to Grade 3 preparatory.', image: '/assets/first-online-announcement.webp', tag: isArabic ? 'تعليم أونلاين' : 'ONLINE LEARNING', stamp: '01' },
    ...EVENTS.filter(event => event.status === 'completed').map((event, index) => ({ id: event.slug, type: 'in-person', title: event.title[isArabic ? 'ar' : 'en'], date: event.date ? new Intl.DateTimeFormat(isArabic ? 'ar-EG' : 'en-US', { day: 'numeric', month: 'long' }).format(new Date(`${event.date}T12:00:00`)) : (isArabic ? 'التاريخ غير محدد' : 'Date to be confirmed'), place: event.location[isArabic ? 'ar' : 'en'], body: event.summary[isArabic ? 'ar' : 'en'], image: event.image || '/assets/story-city.webp', tag: isArabic ? 'نشاط مجتمعي' : 'COMMUNITY ACTIVITY', stamp: String(index + 2).padStart(2, '0') })),
  ], [isArabic])
  const visible = items.filter(item => filter === 'all' || item.type === filter)
  return <>
    <PageHero eyebrow={t('activities.eyebrow')} title={t('activities.title')} description={t('activities.description')} image="/assets/story-world.webp" visualImage="/assets/first-online-announcement.webp" visualMeta={isArabic ? 'أول إعلان تعليمي' : 'FIRST LEARNING ANNOUNCEMENT'} visualLabel={isArabic ? 'من أول تجربة للي جاي' : 'FROM THE FIRST TRY TO WHAT’S NEXT'} index="04" variant="activities" />
    <section className="container section archive-section activities-page-v2">
      <div className="archive-toolbar"><div><span className="eyebrow">{isArabic ? 'أرشيف التجارب' : 'DOCUMENTED EXPERIENCES'}</span><p>{isArabic ? 'كل تجربة بتضيف حاجة للحكاية، حتى لو كانت أول خطوة صغيرة.' : 'Every experience adds something to the story, even when it is a small first step.'}</p></div><div className="filter-group" aria-label={isArabic ? 'تصفية الأنشطة' : 'Filter activities'}>
        {['all', 'online', 'in-person'].map(value => <button key={value} className={filter === value ? 'filter-button active' : 'filter-button'} onClick={() => setFilter(value)}>{value === 'all' ? t('activities.filters.all') : value === 'online' ? t('activities.filters.online') : t('activities.filters.inPerson')}</button>)}
      </div></div>
      <AnimatePresence mode="popLayout">
        <motion.div className="activity-grid activity-grid-v2" layout>
          {visible.map((item, index) => <motion.article className="activity-card activity-card-v2" key={item.id} layout initial={{ opacity: 0, y: 18 }} animate={{ opacity: 1, y: 0 }} exit={{ opacity: 0, scale: .97 }} transition={{ duration: .32, delay: index * .04 }}>
            <div className="activity-art activity-art-image"><img src={item.image} alt="" loading="lazy" /><span>{item.stamp} / HVT</span><b>{item.tag}</b><i /></div>
            <div className="activity-card-body"><span className="eyebrow">{item.tag}</span><h2>{item.title}</h2><p>{item.body}</p><div className="activity-meta"><span>◷ {item.date}</span><span>⌖ {item.place}</span></div><Link to="/events" className="activity-detail-link">{isArabic ? 'شوف الفعاليات' : 'Explore events'} <b>↗</b></Link></div>
          </motion.article>)}
        </motion.div>
      </AnimatePresence>
      <div className="activities-archive-note"><span className="eyebrow">{isArabic ? 'لسه فيه فصول جاية' : 'MORE CHAPTERS AHEAD'}</span><p>{isArabic ? 'هنضيف توثيق كل نشاط جديد هنا، بالصور والتفاصيل اللي تحكي التجربة زي ما حصلت.' : 'We will keep adding each new activity here, with photographs and details that tell the experience as it happened.'}</p></div>
    </section>
  </>
}
