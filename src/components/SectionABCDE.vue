<template>
  <div class="form-section">
    <h2 class="section-title">חלק 3: בדיקת A-B-C-D-E</h2>

    <!-- Section A: Airway & Consciousness -->
    <div class="subsection">
      <h3 class="subsection-title">A - נתיב אוויר והכרה</h3>
      
      <div class="form-group">
        <label class="form-label">מצב הכרה:</label>
        <div class="radio-group-vertical">
          <label class="radio-label">
            <input type="radio" v-model="dataA.consciousness" value="בהכרה מלאה" />
            <span>בהכרה מלאה</span>
          </label>
          <label class="radio-label">
            <input type="radio" v-model="dataA.consciousness" value="מגיב לקול" />
            <span>מגיב לקול</span>
          </label>
          <label class="radio-label">
            <input type="radio" v-model="dataA.consciousness" value="מגיב לכאב" />
            <span>מגיב לכאב</span>
          </label>
          <label class="radio-label">
            <input type="radio" v-model="dataA.consciousness" value="מחוסר הכרה" />
            <span>מחוסר הכרה</span>
          </label>
        </div>
      </div>

      <div class="form-group">
        <label class="checkbox-label">
          <input type="checkbox" v-model="dataA.airwayOpen" />
          <span>נתיב אוויר פתוח</span>
        </label>
      </div>

      <div class="form-group">
        <label class="form-label" for="aAdditional">הערות נוספות:</label>
        <input
          id="aAdditional"
          type="text"
          v-model="dataA.additionalNotes"
          class="form-input"
          placeholder="הערות נוספות..."
        />
      </div>
    </div>

    <!-- Section B: Breathing -->
    <div class="subsection">
      <h3 class="subsection-title">B - נשימה</h3>
      
      <div class="form-group">
        <label class="form-label">מצב הנשימה:</label>
        <div class="radio-group">
          <label class="radio-label">
            <input type="radio" v-model="dataB.respiratoryStatus" value="תקינה" />
            <span>תקינה</span>
          </label>
          <label class="radio-label">
            <input type="radio" v-model="dataB.respiratoryStatus" value="מאומצת" />
            <span>מאומצת</span>
          </label>
        </div>
      </div>

      <div class="form-group">
        <div class="checkbox-grid">
          <label class="checkbox-label">
            <input type="checkbox" v-model="dataB.abnormalSounds" />
            <span>קולות נשימה חריגים</span>
          </label>
          <label class="checkbox-label">
            <input type="checkbox" v-model="dataB.auxiliaryMuscles" />
            <span>שימוש בשרירי עזר</span>
          </label>
          <label class="checkbox-label">
            <input type="checkbox" v-model="dataB.cyanosis" />
            <span>ציאנוזיס</span>
          </label>
        </div>
      </div>

      <div class="form-group">
        <label class="form-label">סטורציה:</label>
        <div class="radio-group">
          <label class="radio-label">
            <input type="radio" v-model="dataB.saturation" value="תקינה" />
            <span>תקינה</span>
          </label>
          <label class="radio-label">
            <input type="radio" v-model="dataB.saturation" value="לא תקינה" />
            <span>לא תקינה</span>
          </label>
        </div>
      </div>

      <div class="form-group">
        <label class="form-label" for="satValue">ערך סטורציה (%):</label>
        <input
          id="satValue"
          type="text"
          v-model="dataB.saturationValue"
          class="form-input small-input"
          placeholder="למשל: 98"
        />
      </div>

      <div class="form-group">
        <label class="form-label" for="bAdditional">הערות נוספות:</label>
        <input
          id="bAdditional"
          type="text"
          v-model="dataB.additionalNotes"
          class="form-input"
          placeholder="הערות נוספות..."
        />
      </div>
    </div>

    <!-- Section C: Circulation -->
    <div class="subsection">
      <h3 class="subsection-title">C - מחזור דם</h3>
      
      <div class="form-group">
        <label class="form-label">דופק:</label>
        <div class="checkbox-grid">
          <label class="checkbox-label">
            <input type="checkbox" v-model="dataC.radialPulse" />
            <span>רדיאלי נימוש</span>
          </label>
          <label class="checkbox-label">
            <input type="checkbox" v-model="dataC.regularPulse" />
            <span>סדיר</span>
          </label>
          <label class="checkbox-label">
            <input type="checkbox" v-model="dataC.tachycardia" />
            <span>טאכיקארדי</span>
          </label>
          <label class="checkbox-label">
            <input type="checkbox" v-model="dataC.bradycardia" />
            <span>ברדיקארדי</span>
          </label>
        </div>
      </div>

      <div class="form-group">
        <label class="form-label">לחץ דם:</label>
        <div class="radio-group">
          <label class="radio-label">
            <input type="radio" v-model="dataC.bloodPressure" value="היפוטנסיבי" />
            <span>היפוטנסיבי</span>
          </label>
          <label class="radio-label">
            <input type="radio" v-model="dataC.bloodPressure" value="נורמוטנסיבי" />
            <span>נורמוטנסיבי</span>
          </label>
          <label class="radio-label">
            <input type="radio" v-model="dataC.bloodPressure" value="היפרטנסיבי" />
            <span>היפרטנסיבי</span>
          </label>
        </div>
      </div>

      <div class="form-group">
        <label class="form-label">עור:</label>
        <div class="checkbox-grid">
          <label class="checkbox-label">
            <input type="checkbox" value="תקין" v-model="dataC.skinCondition" />
            <span>תקין</span>
          </label>
          <label class="checkbox-label">
            <input type="checkbox" value="חיוור" v-model="dataC.skinCondition" />
            <span>חיוור</span>
          </label>
          <label class="checkbox-label">
            <input type="checkbox" value="לח" v-model="dataC.skinCondition" />
            <span>לח</span>
          </label>
          <label class="checkbox-label">
            <input type="checkbox" value="סמוק" v-model="dataC.skinCondition" />
            <span>סמוק</span>
          </label>
        </div>
      </div>

      <div class="form-group">
        <label class="form-label">טמפרטורה:</label>
        <div class="radio-group">
          <label class="radio-label">
            <input type="radio" v-model="dataC.temperature" value="חם למגע" />
            <span>חם למגע</span>
          </label>
          <label class="radio-label">
            <input type="radio" v-model="dataC.temperature" value="קר למגע" />
            <span>קר למגע</span>
          </label>
          <label class="radio-label">
            <input type="radio" v-model="dataC.temperature" value="תקין" />
            <span>תקין</span>
          </label>
        </div>
      </div>

      <div class="form-group">
        <label class="form-label" for="cAdditional">הערות נוספות:</label>
        <input
          id="cAdditional"
          type="text"
          v-model="dataC.additionalNotes"
          class="form-input"
          placeholder="הערות נוספות..."
        />
      </div>
    </div>

    <!-- Section D: Disability -->
    <div class="subsection">
      <h3 class="subsection-title">D - נכות/מוגבלות נוירולוגית</h3>
      
      <div class="form-group">
        <label class="checkbox-label">
          <input type="checkbox" v-model="dataD.oriented" />
          <span>מתמצא במקום ובזמן</span>
        </label>
      </div>

      <div class="form-group">
        <label class="form-label">רמת סוכר:</label>
        <div class="radio-group">
          <label class="radio-label">
            <input type="radio" v-model="dataD.glucose" value="תקין" />
            <span>תקין</span>
          </label>
          <label class="radio-label">
            <input type="radio" v-model="dataD.glucose" value="היפרגליקמיה" />
            <span>היפרגליקמיה</span>
          </label>
          <label class="radio-label">
            <input type="radio" v-model="dataD.glucose" value="היפוגליקמיה" />
            <span>היפוגליקמיה</span>
          </label>
        </div>
      </div>

      <div class="form-group">
        <label class="form-label" for="glucoseValue">ערך סוכר:</label>
        <input
          id="glucoseValue"
          type="text"
          v-model="dataD.glucoseValue"
          class="form-input small-input"
          placeholder="למשל: 120"
        />
      </div>

      <div class="form-group">
        <label class="form-label">אישונים:</label>
        <div class="checkbox-grid">
          <label class="checkbox-label">
            <input type="checkbox" v-model="dataD.equalPupils" />
            <span>אישונים שווים</span>
          </label>
          <label class="checkbox-label">
            <input type="checkbox" v-model="dataD.reactiveToLight" />
            <span>מגיבים לאור</span>
          </label>
        </div>
      </div>

      <div class="form-group">
        <label class="checkbox-label">
          <input type="checkbox" v-model="dataD.fastNormal" />
          <span>FAST תקין</span>
        </label>
      </div>

      <div class="form-group">
        <label class="form-label">גפיים:</label>
        <div class="checkbox-grid">
          <label class="checkbox-label">
            <input type="checkbox" v-model="dataD.limbsMovement" />
            <span>תנועה תקינה</span>
          </label>
          <label class="checkbox-label">
            <input type="checkbox" v-model="dataD.limbsSensation" />
            <span>תחושה תקינה</span>
          </label>
        </div>
      </div>

      <div class="form-group">
        <label class="form-label" for="dAdditional">הערות נוספות:</label>
        <input
          id="dAdditional"
          type="text"
          v-model="dataD.additionalNotes"
          class="form-input"
          placeholder="הערות נוספות..."
        />
      </div>
    </div>

    <!-- Section E: Exposure -->
    <div class="subsection">
      <h3 class="subsection-title">E - הפשטה וחבלות</h3>
      
      <div class="form-group">
        <label class="form-label" for="injuries">תיאור חבלות ופציעות:</label>
        <textarea
          id="injuries"
          v-model="dataE.injuries"
          class="form-textarea"
          rows="3"
          placeholder="תאר/י חבלות, שטפי דם, פציעות וכו'..."
        ></textarea>
      </div>

      <div class="form-group">
        <label class="form-label" for="eAdditional">הערות נוספות:</label>
        <input
          id="eAdditional"
          type="text"
          v-model="dataE.additionalNotes"
          class="form-input"
          placeholder="הערות נוספות..."
        />
      </div>
    </div>
  </div>
</template>

<script setup lang="ts">
import { toRefs } from 'vue'
import type {
  SectionAData,
  SectionBData,
  SectionCData,
  SectionDData,
  SectionEData
} from '../types/anamnesis'

const props = defineProps<{
  dataA: SectionAData
  dataB: SectionBData
  dataC: SectionCData
  dataD: SectionDData
  dataE: SectionEData
}>()

const { dataA, dataB, dataC, dataD, dataE } = toRefs(props)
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

.subsection {
  margin-bottom: 2rem;
  padding: 1rem;
  background: var(--orange-bg);
  border-radius: 8px;
}

.subsection:last-child {
  margin-bottom: 0;
}

.subsection-title {
  color: var(--orange-light);
  font-size: 1.1rem;
  font-weight: 600;
  margin-bottom: 1rem;
}

.form-group {
  margin-bottom: 1rem;
}

.form-label {
  display: block;
  font-weight: 500;
  margin-bottom: 0.5rem;
  color: #333;
}

.radio-group {
  display: flex;
  gap: 1rem;
  flex-wrap: wrap;
}

.radio-group-vertical {
  display: flex;
  flex-direction: column;
  gap: 0.5rem;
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
  grid-template-columns: repeat(auto-fit, minmax(200px, 1fr));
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

.form-input.small-input {
  max-width: 150px;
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
