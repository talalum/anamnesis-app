<template>
  <div class="form-section">
    <h2 class="section-title">חלק 4: טיפול והעברת אחריות</h2>

    <div class="form-group">
      <label class="form-label">טיפולים שניתנו:</label>
      <div class="checkbox-grid">
        <label class="checkbox-label">
          <input type="checkbox" v-model="data.oxygen" />
          <span>חמצן</span>
        </label>
        <label class="checkbox-label">
          <input type="checkbox" v-model="data.bandage" />
          <span>חבישה</span>
        </label>
        <label class="checkbox-label">
          <input type="checkbox" v-model="data.aspirin" />
          <span>אספירין</span>
        </label>
        <label class="checkbox-label">
          <input type="checkbox" v-model="data.morphine" />
          <span>מורפין</span>
        </label>
      </div>
    </div>

    <div class="form-group">
      <label class="form-label" for="otherTreatments">טיפולים נוספים:</label>
      <textarea
        id="otherTreatments"
        v-model="data.otherTreatments"
        class="form-textarea"
        rows="3"
        placeholder="תאר/י טיפולים נוספים שניתנו..."
      ></textarea>
    </div>

    <div class="form-group">
      <label class="form-label" for="transferredTo">האחריות הועברה ל:</label>
      <input
        id="transferredTo"
        type="text"
        v-model="data.transferredTo"
        class="form-input"
        placeholder="למשל: צוות מד״א, בית החולים..."
      />
    </div>
  </div>
</template>

<script setup lang="ts">
import { toRefs } from 'vue'
import type { TreatmentData } from '../types/anamnesis'

const props = defineProps<{
  data: TreatmentData
}>()

const { data } = toRefs(props)
</script>

<style scoped>
.form-section {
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

.form-group {
  margin-bottom: 1.25rem;
}

.form-label {
  display: block;
  font-weight: 500;
  margin-bottom: 0.5rem;
  color: #333;
}

.checkbox-label {
  display: flex;
  align-items: center;
  gap: 0.5rem;
  cursor: pointer;
  font-size: 1rem;
}

.checkbox-label input[type="checkbox"] {
  width: 18px;
  height: 18px;
  cursor: pointer;
  accent-color: var(--orange-primary);
}

.checkbox-grid {
  display: grid;
  grid-template-columns: repeat(auto-fit, minmax(150px, 1fr));
  gap: 0.75rem;
}

.form-input {
  width: 100%;
  padding: 0.75rem;
  border: 2px solid #e0e0e0;
  border-radius: 8px;
  font-size: 1rem;
  transition: border-color 0.3s;
  font-family: 'Heebo', sans-serif;
}

.form-input:focus {
  outline: none;
  border-color: var(--orange-primary);
}

.form-textarea {
  width: 100%;
  padding: 0.75rem;
  border: 2px solid #e0e0e0;
  border-radius: 8px;
  font-size: 1rem;
  font-family: 'Heebo', sans-serif;
  resize: vertical;
  transition: border-color 0.3s;
}

.form-textarea:focus {
  outline: none;
  border-color: var(--orange-primary);
}
</style>
