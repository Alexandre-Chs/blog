import { DateTime } from 'luxon'

export const formatDate = (dateString: Date | null) => {
  if (!dateString) return null

  // One time zone for everyone: the server and the browser must write the same day.
  return DateTime.fromJSDate(dateString, { zone: 'Europe/Paris' }).toFormat('LLL dd, yyyy')
}
