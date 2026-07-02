export default defineNuxtConfig({
  compatibilityDate: '2024-11-01',
  devtools: { enabled: true },
  modules: ['@nuxtjs/tailwindcss'],
  css: ['~/assets/css/main.css'],
  app: {
    head: {
      title: 'QR Generator',
      meta: [
        {
          name: 'description',
          content: 'Generate QR codes from links or text instantly.'
        }
      ]
    }
  }
})
