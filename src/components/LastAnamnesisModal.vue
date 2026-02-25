<template>
  <Teleport to="body">
    <Transition name="modal">
      <div v-if="isOpen" class="modal-overlay" @click="close">
        <div class="modal-container" @click.stop>
          <div class="modal-header">
            <h2 class="modal-title">האנמנזה האחרונה שיצרת</h2>
            <button @click="close" class="close-button" aria-label="סגור">
              ×
            </button>
          </div>

          <div v-if="!savedAnamnesis" class="modal-body">
            <p class="empty-message">עדיין לא יצרת אנמנזה</p>
          </div>

          <div v-else class="modal-body">
            <div class="timestamp">
              <strong>נוצר בתאריך:</strong> {{ formattedDate }}
              <br />
              <strong>בשעה:</strong> {{ formattedTime }}
            </div>

            <div class="anamnesis-text">
              {{ savedAnamnesis.text }}
            </div>

            <div class="button-group">
              <button @click="copyToClipboard" class="btn btn-primary">
                <span v-if="!copied">העתק ללוח</span>
                <span v-else>✓ הועתק!</span>
              </button>

              <button @click="confirmDelete" class="btn btn-danger">
                מחק אנמנזה
              </button>
            </div>

            <div v-if="message" class="message">{{ message }}</div>
          </div>

          <div v-if="showDeleteConfirm" class="confirm-overlay" @click.stop>
            <div class="confirm-dialog">
              <p>האם אתה בטוח שברצונך למחוק את האנמנזה האחרונה?</p>
              <div class="confirm-buttons">
                <button @click="deleteAnamnesis" class="btn btn-danger">
                  כן, מחק
                </button>
                <button @click="showDeleteConfirm = false" class="btn btn-secondary">
                  ביטול
                </button>
              </div>
            </div>
          </div>
        </div>
      </div>
    </Transition>
  </Teleport>
</template>

<script setup lang="ts">
import { ref, computed } from 'vue'
import type { SavedAnamnesis } from '../types/anamnesis'

const props = defineProps<{
  isOpen: boolean
  savedAnamnesis: SavedAnamnesis | null
}>()

const emit = defineEmits<{
  close: []
  delete: []
}>()

const copied = ref(false)
const message = ref('')
const showDeleteConfirm = ref(false)

const formattedDate = computed(() => {
  if (!props.savedAnamnesis) return ''
  const date = new Date(props.savedAnamnesis.timestamp)
  return date.toLocaleDateString('he-IL', {
    day: '2-digit',
    month: '2-digit',
    year: 'numeric'
  })
})

const formattedTime = computed(() => {
  if (!props.savedAnamnesis) return ''
  const date = new Date(props.savedAnamnesis.timestamp)
  return date.toLocaleTimeString('he-IL', {
    hour: '2-digit',
    minute: '2-digit',
    hour12: false
  })
})

const close = () => {
  emit('close')
}

const copyToClipboard = async () => {
  if (!props.savedAnamnesis) return

  try {
    await navigator.clipboard.writeText(props.savedAnamnesis.text)
    copied.value = true
    message.value = 'הטקסט הועתק ללוח!'
    setTimeout(() => {
      copied.value = false
      message.value = ''
    }, 2000)
  } catch (error) {
    message.value = 'שגיאה בהעתקה ללוח'
    setTimeout(() => {
      message.value = ''
    }, 2000)
  }
}

const confirmDelete = () => {
  showDeleteConfirm.value = true
}

const deleteAnamnesis = () => {
  emit('delete')
  showDeleteConfirm.value = false
  setTimeout(() => {
    close()
  }, 300)
}
</script>

<style scoped>
.modal-overlay {
  position: fixed;
  top: 0;
  left: 0;
  width: 100%;
  height: 100%;
  background: rgba(0, 0, 0, 0.6);
  display: flex;
  justify-content: center;
  align-items: center;
  z-index: 1000;
  padding: 1rem;
}

.modal-container {
  background: white;
  border-radius: 12px;
  max-width: 700px;
  width: 100%;
  max-height: 90vh;
  display: flex;
  flex-direction: column;
  box-shadow: 0 10px 40px rgba(0, 0, 0, 0.3);
  position: relative;
}

.modal-header {
  display: flex;
  justify-content: space-between;
  align-items: center;
  padding: 1.5rem;
  border-bottom: 2px solid var(--orange-bg);
}

.modal-title {
  color: var(--orange-primary);
  font-size: 1.4rem;
  font-weight: 700;
  margin: 0;
}

.close-button {
  background: none;
  border: none;
  font-size: 2rem;
  line-height: 1;
  cursor: pointer;
  color: #999;
  transition: color 0.3s;
  padding: 0;
  width: 32px;
  height: 32px;
}

.close-button:hover {
  color: var(--orange-primary);
}

.modal-body {
  padding: 1.5rem;
  overflow-y: auto;
  flex: 1;
}

.empty-message {
  text-align: center;
  padding: 2rem;
  color: #999;
  font-style: italic;
  font-size: 1.1rem;
}

.timestamp {
  background: var(--orange-bg);
  padding: 1rem;
  border-radius: 8px;
  margin-bottom: 1.5rem;
  color: #555;
  line-height: 1.8;
  border-right: 4px solid var(--orange-primary);
}

.anamnesis-text {
  background: #f9f9f9;
  padding: 1.25rem;
  border-radius: 8px;
  line-height: 1.8;
  color: #333;
  margin-bottom: 1.5rem;
  white-space: pre-wrap;
  word-wrap: break-word;
  border: 1px solid #e0e0e0;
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

.btn-primary {
  background: var(--orange-primary);
  color: white;
}

.btn-primary:hover {
  background: var(--orange-light);
  transform: translateY(-2px);
  box-shadow: 0 4px 12px rgba(255, 107, 53, 0.3);
}

.btn-danger {
  background: #e74c3c;
  color: white;
}

.btn-danger:hover {
  background: #c0392b;
  transform: translateY(-2px);
  box-shadow: 0 4px 12px rgba(231, 76, 60, 0.3);
}

.btn-secondary {
  background: white;
  color: #333;
  border: 2px solid #ddd;
}

.btn-secondary:hover {
  background: #f5f5f5;
}

.message {
  margin-top: 1rem;
  padding: 0.75rem;
  border-radius: 8px;
  text-align: center;
  font-weight: 500;
  background: #d4edda;
  color: #155724;
  border: 1px solid #c3e6cb;
}

.confirm-overlay {
  position: absolute;
  top: 0;
  left: 0;
  width: 100%;
  height: 100%;
  background: rgba(0, 0, 0, 0.5);
  display: flex;
  justify-content: center;
  align-items: center;
  border-radius: 12px;
}

.confirm-dialog {
  background: white;
  padding: 2rem;
  border-radius: 12px;
  max-width: 400px;
  box-shadow: 0 8px 32px rgba(0, 0, 0, 0.3);
}

.confirm-dialog p {
  margin-bottom: 1.5rem;
  font-size: 1.1rem;
  color: #333;
  text-align: center;
}

.confirm-buttons {
  display: flex;
  gap: 1rem;
  justify-content: center;
}

/* Modal Transition */
.modal-enter-active,
.modal-leave-active {
  transition: opacity 0.3s ease;
}

.modal-enter-from,
.modal-leave-to {
  opacity: 0;
}

.modal-enter-active .modal-container,
.modal-leave-active .modal-container {
  transition: transform 0.3s ease;
}

.modal-enter-from .modal-container,
.modal-leave-to .modal-container {
  transform: scale(0.9);
}
</style>
