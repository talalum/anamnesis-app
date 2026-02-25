<template>
  <div class="form-section">
    <h2 class="section-title">חלק 2: סיפור מקרה</h2>
    <div class="form-group">
      <label class="form-label" for="complaint">על מה המטופל/ת מתלונן/ת?</label>
      <textarea
        id="complaint"
        v-model="data.complaint"
        class="form-textarea"
        rows="5"
        placeholder="תאר/י את התלונה העיקרית של המטופל/ת ומה קרה..."
      ></textarea>
    </div>
  </div>
</template>

<script setup lang="ts">
import { toRefs } from 'vue'
import type { SectionTwoData } from '../types/anamnesis'

const props = defineProps<{
  data: SectionTwoData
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
