<template>
  <div class="output-section">
    <h2 class="section-title">הטקסט הסופי</h2>
    
    <div v-if="!generatedText" class="empty-state">
      <p>לחץ על "צור אנמנזה" כדי ליצור טקסט</p>
    </div>

    <div v-else class="output-container">
      <div v-if="!isEditing" class="text-display">
        <p class="generated-text">{{ displayText }}</p>
      </div>

      <div v-else class="text-editor">
        <textarea
          v-model="editedText"
          class="edit-textarea"
          rows="10"
        ></textarea>
      </div>

      <div class="button-group">
        <button
          v-if="!isEditing"
          @click="startEditing"
          class="btn btn-secondary"
        >
          ערוך טקסט
        </button>
        <button
          v-else
          @click="saveEdit"
          class="btn btn-secondary"
        >
          שמור עריכה
        </button>

        <button
          @click="copyToClipboard"
          class="btn btn-primary"
          :disabled="!generatedText"
        >
          <span v-if="!copied">העתק ללוח</span>
          <span v-else>✓ הועתק!</span>
        </button>

        <button
          @click="saveAnamnesis"
          class="btn btn-success"
          :disabled="!generatedText"
        >
          <span v-if="!saved">שמור כאנמנזה אחרונה</span>
          <span v-else>✓ נשמר!</span>
        </button>
      </div>

      <div v-if="message" class="message" :class="messageType">
        {{ message }}
      </div>
    </div>
  </div>
</template>

<script setup lang="ts">
import { ref, watch } from 'vue'

const props = defineProps<{
  generatedText: string
}>()

const emit = defineEmits<{
  save: [text: string]
}>()

const isEditing = ref(false)
const editedText = ref('')
const displayText = ref(props.generatedText)
const copied = ref(false)
const saved = ref(false)
const message = ref('')
const messageType = ref<'success' | 'error'>('success')

const startEditing = () => {
  editedText.value = displayText.value
  isEditing.value = true
}

const saveEdit = () => {
  displayText.value = editedText.value
  isEditing.value = false
  showMessage('השינויים נשמרו', 'success')
}

const copyToClipboard = async () => {
  try {
    await navigator.clipboard.writeText(displayText.value)
    copied.value = true
    showMessage('הטקסט הועתק ללוח!', 'success')
    setTimeout(() => {
      copied.value = false
    }, 2000)
  } catch (error) {
    showMessage('שגיאה בהעתקה ללוח', 'error')
  }
}

const saveAnamnesis = () => {
  if (!displayText.value.trim()) {
    showMessage('לא ניתן לשמור טקסט ריק', 'error')
    return
  }
  
  emit('save', displayText.value)
  saved.value = true
  showMessage('האנמנזה נשמרה בהצלחה!', 'success')
  
  setTimeout(() => {
    saved.value = false
  }, 2000)
}

const showMessage = (text: string, type: 'success' | 'error') => {
  message.value = text
  messageType.value = type
  setTimeout(() => {
    message.value = ''
  }, 3000)
}

// Update display text when prop changes
watch(() => props.generatedText, (newText) => {
  displayText.value = newText
  isEditing.value = false
})
</script>

<style scoped>
.output-section {
  background: white;
  padding: 1.5rem;
  border-radius: 12px;
  box-shadow: 0 2px 8px rgba(255, 107, 53, 0.1);
  margin-bottom: 1.5rem;
}

.section-title {
  color: var(--orange-primary);
  font-size: 1.3rem;
  font-weight: 700;
  margin-bottom: 1.5rem;
  border-right: 4px solid var(--orange-primary);
  padding-right: 0.75rem;
}

.empty-state {
  text-align: center;
  padding: 2rem;
  color: #999;
  font-style: italic;
}

.output-container {
  margin-top: 1rem;
}

.text-display {
  background: var(--orange-bg);
  padding: 1.25rem;
  border-radius: 8px;
  margin-bottom: 1rem;
  border: 2px solid var(--orange-pale);
}

.generated-text {
  line-height: 1.8;
  color: #333;
  font-size: 1rem;
  white-space: pre-wrap;
  word-wrap: break-word;
}

.text-editor {
  margin-bottom: 1rem;
}

.edit-textarea {
  width: 100%;
  padding: 1rem;
  border: 2px solid var(--orange-primary);
  border-radius: 8px;
  font-size: 1rem;
  font-family: 'Heebo', sans-serif;
  line-height: 1.8;
  resize: vertical;
  min-height: 200px;
}

.edit-textarea:focus {
  outline: none;
  border-color: var(--orange-light);
}

.button-group {
  display: flex;
  gap: 1rem;
  flex-wrap: wrap;
}

.btn {
  padding: 0.75rem 1.5rem;
  border: none;
  border-radius: 8px;
  font-size: 1rem;
  font-weight: 500;
  cursor: pointer;
  transition: all 0.3s;
  font-family: 'Heebo', sans-serif;
}

.btn:disabled {
  opacity: 0.5;
  cursor: not-allowed;
}

.btn-primary {
  background: var(--orange-primary);
  color: white;
}

.btn-primary:hover:not(:disabled) {
  background: var(--orange-light);
  transform: translateY(-2px);
  box-shadow: 0 4px 12px rgba(255, 107, 53, 0.3);
}

.btn-secondary {
  background: white;
  color: var(--orange-primary);
  border: 2px solid var(--orange-primary);
}

.btn-secondary:hover:not(:disabled) {
  background: var(--orange-bg);
}

.btn-success {
  background: #4CAF50;
  color: white;
}

.btn-success:hover:not(:disabled) {
  background: #45a049;
  transform: translateY(-2px);
  box-shadow: 0 4px 12px rgba(76, 175, 80, 0.3);
}

.message {
  margin-top: 1rem;
  padding: 0.75rem;
  border-radius: 8px;
  text-align: center;
  font-weight: 500;
}

.message.success {
  background: #d4edda;
  color: #155724;
  border: 1px solid #c3e6cb;
}

.message.error {
  background: #f8d7da;
  color: #721c24;
  border: 1px solid #f5c6cb;
}
</style>
