<template>
  <form class="space-y-3" @submit.prevent="$emit('submit')">
    <label for="qr-value" class="block text-sm font-semibold text-slate-800">Text or URL</label>
    <textarea
      id="qr-value"
      :value="modelValue"
      class="min-h-36 w-full resize-y rounded-lg border bg-white px-4 py-3 text-base leading-6 text-slate-900 shadow-sm outline-none transition placeholder:text-slate-400 focus:border-blue-500 focus:ring-4 focus:ring-blue-100"
      :class="error ? 'border-red-300 focus:border-red-500 focus:ring-red-100' : 'border-slate-200'"
      placeholder="Enter a link, message, contact detail, or any text"
      @input="emit('update:modelValue', ($event.target as HTMLTextAreaElement).value)"
    />
    <p v-if="error" class="text-sm font-medium text-red-600">{{ error }}</p>
    <p v-else class="text-sm text-slate-500">Plain text and URLs both work. QR generation happens locally.</p>
  </form>
</template>

<script setup lang="ts">
defineProps<{
  modelValue: string
  error: string
}>()

const emit = defineEmits<{
  'update:modelValue': [value: string]
  submit: []
}>()
</script>
