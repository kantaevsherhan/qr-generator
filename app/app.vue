<template>
  <div class="min-h-screen bg-gradient-to-br from-slate-50 via-white to-blue-50">
    <main class="mx-auto flex min-h-screen w-full max-w-5xl flex-col px-4 py-8 sm:px-6 lg:px-8">
      <header class="mx-auto w-full max-w-2xl pb-8 pt-6 text-center sm:pt-12">
        <p class="text-sm font-semibold uppercase tracking-[0.18em] text-blue-600">Simple web tool</p>
        <h1 class="mt-4 text-4xl font-bold tracking-tight text-slate-950 sm:text-5xl">QR Generator</h1>
        <p class="mt-4 text-base leading-7 text-slate-600 sm:text-lg">
          Generate QR codes from links or text instantly
        </p>
      </header>

      <section
        class="mx-auto grid w-full max-w-4xl gap-6 rounded-lg border border-slate-200 bg-white p-5 shadow-xl shadow-slate-200/70 sm:p-7 lg:grid-cols-[1.05fr_0.95fr]"
        aria-label="QR code generator"
      >
        <div class="flex flex-col gap-5">
          <QrInput v-model="inputValue" :error="error" @submit="handleGenerate" />

          <div class="flex flex-col gap-3 sm:flex-row">
            <AppButton class="sm:flex-1" :disabled="isGenerating" @click="handleGenerate">
              {{ isGenerating ? 'Generating...' : 'Generate' }}
            </AppButton>
            <AppButton class="sm:w-32" variant="secondary" @click="handleClear">Clear</AppButton>
          </div>
        </div>

        <QrPreview :qr-code-url="qrCodeUrl" :value="generatedValue" :is-generating="isGenerating" @download="downloadPng" />
      </section>

      <footer class="mt-auto py-8 text-center text-sm text-slate-500">
        Built for quick, private QR code generation in your browser.
      </footer>
    </main>
  </div>
</template>

<script setup lang="ts">
const inputValue = ref('')
const { error, generatedValue, isGenerating, qrCodeUrl, clear, downloadPng, generate } = useQrGenerator()

const handleGenerate = async () => {
  await generate(inputValue.value)
}

const handleClear = () => {
  inputValue.value = ''
  clear()
}
</script>
