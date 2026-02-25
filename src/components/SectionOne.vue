<template>
  <div class="form-section">
    <h2 class="section-title">חלק 1: פרטי המטופל</h2>
    <div class="form-group">
      <label class="form-label">מין המטופל:</label>
      <div class="radio-group">
        <label class="radio-label">
          <input type="radio" v-model="data.gender" value="בן" />
          <span>בן</span>
        </label>
        <label class="radio-label">
          <input type="radio" v-model="data.gender" value="בת" />
          <span>בת</span>
        </label>
      </div>
    </div>

    <div class="form-group">
      <label class="form-label" for="age">גיל:</label>
      <input
        id="age"
        type="number"
        v-model.number="data.age"
        class="form-input"
        placeholder="הכנס גיל"
        min="0"
        max="120"
      />
    </div>

    <div class="form-group">
      <label class="form-label" for="medicalHistory">רקע רפואי:</label>
      <textarea
        id="medicalHistory"
        v-model="data.medicalHistory"
        class="form-textarea"
        rows="3"
        placeholder="למשל: יתר לחץ דם, סוכרת, אסטמה..."
      ></textarea>
    </div>
  </div>
</template>

<script setup lang="ts">
import { toRefs } from 'vue'
import type { SectionOneData } from '../types/anamnesis'

const props = defineProps<{
  data: SectionOneData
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

.radio-group {
  display: flex;
  gap: 1.5rem;
}

.radio-label {
  display: flex;
  align-items: center;
  gap: 0.5rem;
  cursor: pointer;
  font-size: 1rem;
}

.radio-label input[type="radio"] {
  width: 18px;
  height: 18px;
  cursor: pointer;
  accent-color: var(--orange-primary);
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
