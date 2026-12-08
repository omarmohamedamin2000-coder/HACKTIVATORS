import { Link } from 'react-router'
import type { ReactNode } from 'react'

export default function ArrowLink({ to, children, secondary = false }: { to: string; children: ReactNode; secondary?: boolean }) {
  return <Link to={to} className={`arrow-link ${secondary ? 'secondary' : ''}`}><span>{children}</span><b aria-hidden="true">↗</b></Link>
}
