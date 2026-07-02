<template>
  <div class="flex min-h-80 flex-col rounded-lg border border-slate-200 bg-slate-50 p-5">
    <div class="flex items-center justify-between gap-3">
      <div>
        <h2 class="text-base font-semibold text-slate-900">Preview</h2>
        <p class="mt-1 text-sm text-slate-500">Download your QR code as a PNG.</p>
      </div>
    </div>

    <div class="flex flex-1 items-center justify-center py-6">
      <div
        v-if="qrCodeUrl"
        class="rounded-lg border border-slate-200 bg-white p-4 shadow-sm"
      >
        <img
          :src="qrCodeUrl"
          :alt="`QR code for ${value}`"
          class="size-56 rounded-lg sm:size-64"
        >
      </div>

      <div v-else class="flex size-56 flex-col items-center justify-center rounded-lg border border-dashed border-slate-300 bg-white p-6 text-center sm:size-64">
        <div class="mb-4 flex size-12 items-center justify-center rounded-lg bg-blue-50 text-2xl font-bold text-blue-600">
          QR
        </div>
        <p class="text-sm font-medium text-slate-700">Your QR code will appear here.</p>
        <p class="mt-2 text-sm text-slate-500">Enter text or a URL, then generate.</p>
      </div>
    </div>

    <AppButton :disabled="!qrCodeUrl || isGenerating" @click="$emit('download')">
      Download PNG
    </AppButton>
  </div>
</template>

<script setup lang="ts">
defineProps<{
  qrCodeUrl: string
  value: string
  isGenerating: boolean
}>()

defineEmits<{
  download: []
}>()
</script>
