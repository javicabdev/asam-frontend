import type { Debtor, DebtorMemberInfo } from '../types'

const SPAIN_COUNTRY_CODE = '34'
const NATIONAL_NUMBER_LENGTH = 9
const MIN_INTERNATIONAL_LENGTH = 10
const MAX_INTERNATIONAL_LENGTH = 15

/** The person a reminder is addressed to: the member, or the family's main member. */
export function getDebtorContactMember(debtor: Debtor): DebtorMemberInfo | null {
  return debtor.member ?? debtor.family?.primaryMember ?? null
}

/**
 * Turns a phone number as typed in a member's record into the digits-only
 * international form WhatsApp expects. A 9-digit number is taken as Spanish.
 * Returns null when the number cannot be a full phone number.
 */
export function toWhatsAppNumber(phone: string | null | undefined): string | null {
  if (!phone) return null

  const digits = phone.replace(/\D/g, '').replace(/^00/, '')

  if (digits.length === NATIONAL_NUMBER_LENGTH) {
    return `${SPAIN_COUNTRY_CODE}${digits}`
  }
  if (digits.length >= MIN_INTERNATIONAL_LENGTH && digits.length <= MAX_INTERNATIONAL_LENGTH) {
    return digits
  }
  return null
}

/**
 * Link that opens WhatsApp on a chat with `phone` and `message` already typed.
 * Nothing is sent until the user presses send in WhatsApp.
 */
export function buildWhatsAppUrl(phone: string | null | undefined, message: string): string | null {
  const number = toWhatsAppNumber(phone)
  if (!number) return null

  return `https://wa.me/${number}?text=${encodeURIComponent(message)}`
}

// Deliberately loose, but with nothing that could break the mailto link
const EMAIL_PATTERN = /^[^\s@?&#]+@[^\s@?&#]+\.[^\s@?&#]+$/

/**
 * Link that opens the user's mail program on a new message to `email` with
 * `subject` and `body` already typed. Nothing is sent until the user sends it.
 */
export function buildMailtoUrl(
  email: string | null | undefined,
  subject: string,
  body: string
): string | null {
  const address = email?.trim()
  if (!address || !EMAIL_PATTERN.test(address)) return null

  return `mailto:${address}?subject=${encodeURIComponent(subject)}&body=${encodeURIComponent(body)}`
}
