import QRCode from 'qrcode'

export const useQrGenerator = () => {
  const error = ref('')
  const generatedValue = ref('')
  const isGenerating = ref(false)
  const qrCodeUrl = ref('')

  const generate = async (rawValue: string) => {
    const value = rawValue.trim()
    error.value = ''

    if (!value) {
      qrCodeUrl.value = ''
      generatedValue.value = ''
      error.value = 'Enter text or a URL before generating a QR code.'
      return
    }

    if (!import.meta.client) {
      return
    }

    isGenerating.value = true

    try {
      qrCodeUrl.value = await QRCode.toDataURL(value, {
        errorCorrectionLevel: 'M',
        margin: 2,
        scale: 8,
        type: 'image/png',
        color: {
          dark: '#0f172a',
          light: '#ffffff'
        }
      })
      generatedValue.value = value
    } catch {
      qrCodeUrl.value = ''
      generatedValue.value = ''
      error.value = 'Unable to generate a QR code for this input.'
    } finally {
      isGenerating.value = false
    }
  }

  const clear = () => {
    error.value = ''
    generatedValue.value = ''
    qrCodeUrl.value = ''
    isGenerating.value = false
  }

  const downloadPng = () => {
    if (!import.meta.client || !qrCodeUrl.value) {
      return
    }

    const link = document.createElement('a')
    link.href = qrCodeUrl.value
    link.download = 'qr-code.png'
    document.body.appendChild(link)
    link.click()
    link.remove()
  }

  return {
    clear,
    downloadPng,
    error,
    generate,
    generatedValue,
    isGenerating,
    qrCodeUrl
  }
}
