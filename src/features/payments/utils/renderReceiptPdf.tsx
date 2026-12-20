import { pdf } from '@react-pdf/renderer'
import { ReceiptDocument } from '../components/PDFReceipt'
import type { ReceiptTranslations } from '../hooks/useReceiptGenerator'
import type { ReceiptData } from '../types'

/**
 * Renders a receipt to a PDF blob.
 *
 * Kept in its own module so @react-pdf/renderer (about 1.3 MB) is only downloaded
 * when a receipt is actually generated: import it with `await import(...)`.
 */
export const renderReceiptPdf = (
  receipt: ReceiptData,
  translations: ReceiptTranslations,
  language: string
): Promise<Blob> =>
  pdf(
    <ReceiptDocument receipt={receipt} translations={translations} language={language} />
  ).toBlob()
