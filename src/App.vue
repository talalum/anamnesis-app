<template>
  <div class="app-container">
    <header class="app-header">
      <h1 class="app-title">מערכת יצירת אנמנזה רפואית</h1>
      <button @click="openLastAnamnesisModal" class="btn-view-last">
        לצפייה באנמנזה האחרונה שיצרת
      </button>
    </header>

    <main class="main-content">
      <!-- Form Sections -->
      <SectionOne :data="anamnesisData.sectionOne" />
      <SectionTwo :data="anamnesisData.sectionTwo" />
      <SectionABCDE
        :dataA="anamnesisData.sectionA"
        :dataB="anamnesisData.sectionB"
        :dataC="anamnesisData.sectionC"
        :dataD="anamnesisData.sectionD"
        :dataE="anamnesisData.sectionE"
      />
      <SectionTreatment :data="anamnesisData.treatment" />

      <!-- Generate Button -->
      <div class="action-section">
        <button @click="handleGenerate" class="btn-generate">
          צור אנמנזה
        </button>
        <button @click="handleReset" class="btn-reset">
          נקה טופס
        </button>
      </div>

      <!-- Output Display -->
      <OutputDisplay
        v-if="generatedText"
        :generatedText="generatedText"
        @save="handleSave"
      />
    </main>

    <!-- Last Anamnesis Modal -->
    <LastAnamnesisModal
      :isOpen="isModalOpen"
      :savedAnamnesis="lastAnamnesis"
      @close="closeModal"
      @delete="handleDelete"
    />
  </div>
</template>

<script setup lang="ts">
import { ref } from 'vue'
import { useAnamnesis } from './composables/useAnamnesis'
import SectionOne from './components/SectionOne.vue'
import SectionTwo from './components/SectionTwo.vue'
import SectionABCDE from './components/SectionABCDE.vue'
import SectionTreatment from './components/SectionTreatment.vue'
import OutputDisplay from './components/OutputDisplay.vue'
import LastAnamnesisModal from './components/LastAnamnesisModal.vue'

const {
  anamnesisData,
  generateText,
  saveLastAnamnesis,
  getLastAnamnesis,
  deleteLastAnamnesis,
  resetForm
} = useAnamnesis()

const generatedText = ref('')
const isModalOpen = ref(false)
const lastAnamnesis = ref(getLastAnamnesis())

const handleGenerate = () => {
  generatedText.value = generateText()
  
  if (!generatedText.value.trim()) {
    alert('אנא מלא לפחות את הפרטים הבסיסיים (מין, גיל, ותלונה)')
    return
  }
  
  // Scroll to output
  setTimeout(() => {
    const outputElement = document.querySelector('.output-section')
    if (outputElement) {
      outputElement.scrollIntoView({ behavior: 'smooth', block: 'start' })
    }
  }, 100)
}

const handleSave = (text: string) => {
  const success = saveLastAnamnesis(text)
  if (success) {
    lastAnamnesis.value = getLastAnamnesis()
  }
}

const handleReset = () => {
  if (confirm('האם אתה בטוח שברצונך לנקות את כל הטופס?')) {
    resetForm()
    generatedText.value = ''
  }
}

const openLastAnamnesisModal = () => {
  lastAnamnesis.value = getLastAnamnesis()
  isModalOpen.value = true
}

const closeModal = () => {
  isModalOpen.value = false
}

const handleDelete = () => {
  deleteLastAnamnesis()
  lastAnamnesis.value = null
}
</script>

<style scoped>
.app-container {
  min-height: 100vh;
}

.app-header {
  background: white;
  padding: 2rem;
  border-radius: 12px;
  box-shadow: 0 4px 16px rgba(255, 107, 53, 0.15);
  margin-bottom: 2rem;
  text-align: center;
}

.app-title {
  color: var(--orange-primary);
  font-size: 2rem;
  margin-bottom: 1rem;
  text-shadow: 2px 2px 4px rgba(255, 107, 53, 0.1);
}

.btn-view-last {
  padding: 0.75rem 1.5rem;
  background: var(--orange-light);
  color: white;
  border: none;
  border-radius: 8px;
  font-size: 1rem;
  font-weight: 500;
  cursor: pointer;
  transition: all 0.3s;
  font-family: 'Heebo', sans-serif;
}

.btn-view-last:hover {
  background: var(--orange-primary);
  transform: translateY(-2px);
  box-shadow: 0 4px 12px rgba(255, 140, 66, 0.4);
}

.main-content {
  margin-bottom: 2rem;
}

.action-section {
  display: flex;
  gap: 1rem;
  justify-content: center;
  margin-bottom: 2rem;
  flex-wrap: wrap;
}

.btn-generate {
  padding: 1rem 3rem;
  background: linear-gradient(135deg, var(--orange-primary) 0%, var(--orange-light) 100%);
  color: white;
  border: none;
  border-radius: 12px;
  font-size: 1.2rem;
  font-weight: 700;
  cursor: pointer;
  transition: all 0.3s;
  font-family: 'Heebo', sans-serif;
  box-shadow: 0 4px 16px rgba(255, 107, 53, 0.3);
}

.btn-generate:hover {
  transform: translateY(-3px);
  box-shadow: 0 6px 20px rgba(255, 107, 53, 0.4);
}

.btn-generate:active {
  transform: translateY(-1px);
}

.btn-reset {
  padding: 1rem 2rem;
  background: white;
  color: var(--orange-primary);
  border: 2px solid var(--orange-primary);
  border-radius: 12px;
  font-size: 1rem;
  font-weight: 500;
  cursor: pointer;
  transition: all 0.3s;
  font-family: 'Heebo', sans-serif;
}

.btn-reset:hover {
  background: var(--orange-bg);
  transform: translateY(-2px);
}

@media (max-width: 768px) {
  .app-title {
    font-size: 1.5rem;
  }

  .btn-generate {
    width: 100%;
    padding: 1rem 2rem;
  }

  .btn-reset {
    width: 100%;
  }

  .action-section {
    flex-direction: column;
  }
}
</style>
