import { site } from '@/content/site'

// The days on one line and the times below. Each time range stays in one piece.
export function OfficeHours() {
  const { days, morning, afternoon } = site.officeHours

  return (
    <>
      <span className="office-hours__days">
        {days}
        <span className="visually-hidden">,</span>
      </span>{' '}
      <span className="office-hours__range">{morning}</span>{' '}
      <span className="office-hours__range">{afternoon}</span>
    </>
  )
}
