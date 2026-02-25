import { reactive } from 'vue'
import type {
  AnamnesisData,
  SavedAnamnesis,
  Gender
} from '../types/anamnesis'

const STORAGE_KEY = 'lastAnamnesis'

const initialData: AnamnesisData = {
  sectionOne: {
    gender: '',
    age: null,
    medicalHistory: ''
  },
  sectionTwo: {
    complaint: ''
  },
  sectionA: {
    consciousness: '',
    airwayOpen: false,
    additionalNotes: ''
  },
  sectionB: {
    respiratoryStatus: '',
    abnormalSounds: false,
    auxiliaryMuscles: false,
    cyanosis: false,
    saturation: '',
    saturationValue: '',
    additionalNotes: ''
  },
  sectionC: {
    radialPulse: false,
    regularPulse: false,
    tachycardia: false,
    bradycardia: false,
    bloodPressure: '',
    skinCondition: [],
    temperature: '',
    additionalNotes: ''
  },
  sectionD: {
    oriented: false,
    glucose: '',
    glucoseValue: '',
    equalPupils: false,
    reactiveToLight: false,
    fastNormal: false,
    limbsMovement: false,
    limbsSensation: false,
    additionalNotes: ''
  },
  sectionE: {
    injuries: '',
    additionalNotes: ''
  },
  treatment: {
    oxygen: false,
    bandage: false,
    aspirin: false,
    morphine: false,
    otherTreatments: '',
    transferredTo: ''
  }
}

const anamnesisData = reactive<AnamnesisData>(JSON.parse(JSON.stringify(initialData)))

export function useAnamnesis() {
  const generateText = (): string => {
    const parts: string[] = []
    const gender = anamnesisData.sectionOne.gender as Gender

    // Part 1: Gender, Age, Medical History
    if (gender && anamnesisData.sectionOne.age) {
      let part1 = `${gender} כ-${anamnesisData.sectionOne.age}`
      if (anamnesisData.sectionOne.medicalHistory.trim()) {
        part1 += ` ברקע ${anamnesisData.sectionOne.medicalHistory.trim()}`
      }
      part1 += '.'
      parts.push(part1)
    }

    // Part 2: Complaint (gender-aware)
    if (anamnesisData.sectionTwo.complaint.trim()) {
      const complaintVerb = gender === 'בן' ? 'מתלונן' : gender === 'בת' ? 'מתלוננת' : 'מתלונן/ת'
      parts.push(`${complaintVerb} על ${anamnesisData.sectionTwo.complaint.trim()}.`)
    }

    // Part 3: ABCDE Assessment
    const abcdeDetails: string[] = []

    // A - Airway & Consciousness
    if (anamnesisData.sectionA.consciousness) {
      let aSection = `A - ${anamnesisData.sectionA.consciousness}`
      if (anamnesisData.sectionA.airwayOpen) {
        aSection += ', נתיב אוויר פתוח'
      }
      if (anamnesisData.sectionA.additionalNotes.trim()) {
        aSection += `, ${anamnesisData.sectionA.additionalNotes.trim()}`
      }
      abcdeDetails.push(aSection)
    }

    // B - Breathing
    if (anamnesisData.sectionB.respiratoryStatus || anamnesisData.sectionB.saturation) {
      let bSection = 'B - '
      const bParts: string[] = []
      
      if (anamnesisData.sectionB.respiratoryStatus) {
        bParts.push(`נשימה ${anamnesisData.sectionB.respiratoryStatus}`)
      }
      if (anamnesisData.sectionB.abnormalSounds) {
        bParts.push('קולות חריגים')
      }
      if (anamnesisData.sectionB.auxiliaryMuscles) {
        bParts.push('שימוש בשרירי עזר')
      }
      if (anamnesisData.sectionB.cyanosis) {
        bParts.push('ציאנוזיס')
      }
      if (anamnesisData.sectionB.saturation) {
        let satText = `סטורציה ${anamnesisData.sectionB.saturation}`
        if (anamnesisData.sectionB.saturationValue.trim()) {
          satText += ` (${anamnesisData.sectionB.saturationValue.trim()}%)`
        }
        bParts.push(satText)
      }
      if (anamnesisData.sectionB.additionalNotes.trim()) {
        bParts.push(anamnesisData.sectionB.additionalNotes.trim())
      }
      
      if (bParts.length > 0) {
        bSection += bParts.join(', ')
        abcdeDetails.push(bSection)
      }
    }

    // C - Circulation
    const cParts: string[] = []
    if (anamnesisData.sectionC.radialPulse || anamnesisData.sectionC.regularPulse || 
        anamnesisData.sectionC.tachycardia || anamnesisData.sectionC.bradycardia) {
      const pulseParts: string[] = []
      if (anamnesisData.sectionC.radialPulse) pulseParts.push('דופק רדיאלי נימוש')
      if (anamnesisData.sectionC.regularPulse) pulseParts.push('סדיר')
      if (anamnesisData.sectionC.tachycardia) pulseParts.push('טאכיקארדי')
      if (anamnesisData.sectionC.bradycardia) pulseParts.push('ברדיקארדי')
      if (pulseParts.length > 0) {
        cParts.push(`דופק ${pulseParts.join(', ')}`)
      }
    }
    if (anamnesisData.sectionC.bloodPressure) {
      cParts.push(`לחץ דם ${anamnesisData.sectionC.bloodPressure}`)
    }
    if (anamnesisData.sectionC.skinCondition.length > 0) {
      cParts.push(`עור ${anamnesisData.sectionC.skinCondition.join(', ')}`)
    }
    if (anamnesisData.sectionC.temperature) {
      cParts.push(`טמפרטורה ${anamnesisData.sectionC.temperature}`)
    }
    if (anamnesisData.sectionC.additionalNotes.trim()) {
      cParts.push(anamnesisData.sectionC.additionalNotes.trim())
    }
    if (cParts.length > 0) {
      abcdeDetails.push('C - ' + cParts.join(', '))
    }

    // D - Disability
    const dParts: string[] = []
    if (anamnesisData.sectionD.oriented) {
      dParts.push('מתמצא במקום ובזמן')
    }
    if (anamnesisData.sectionD.glucose) {
      let glucoseText = `סוכר ${anamnesisData.sectionD.glucose}`
      if (anamnesisData.sectionD.glucoseValue.trim()) {
        glucoseText += ` (${anamnesisData.sectionD.glucoseValue.trim()})`
      }
      dParts.push(glucoseText)
    }
    if (anamnesisData.sectionD.equalPupils && anamnesisData.sectionD.reactiveToLight) {
      dParts.push('אישונים שווים ומגיבים לאור')
    } else if (anamnesisData.sectionD.equalPupils) {
      dParts.push('אישונים שווים')
    } else if (anamnesisData.sectionD.reactiveToLight) {
      dParts.push('אישונים מגיבים לאור')
    }
    if (anamnesisData.sectionD.fastNormal) {
      dParts.push('FAST תקין')
    }
    if (anamnesisData.sectionD.limbsMovement && anamnesisData.sectionD.limbsSensation) {
      dParts.push('תנועה ותחושה בגפיים תקינים')
    } else if (anamnesisData.sectionD.limbsMovement) {
      dParts.push('תנועה בגפיים תקינה')
    } else if (anamnesisData.sectionD.limbsSensation) {
      dParts.push('תחושה בגפיים תקינה')
    }
    if (anamnesisData.sectionD.additionalNotes.trim()) {
      dParts.push(anamnesisData.sectionD.additionalNotes.trim())
    }
    if (dParts.length > 0) {
      abcdeDetails.push('D - ' + dParts.join(', '))
    }

    // E - Exposure
    if (anamnesisData.sectionE.injuries.trim() || anamnesisData.sectionE.additionalNotes.trim()) {
      const eParts: string[] = []
      if (anamnesisData.sectionE.injuries.trim()) {
        eParts.push(anamnesisData.sectionE.injuries.trim())
      }
      if (anamnesisData.sectionE.additionalNotes.trim()) {
        eParts.push(anamnesisData.sectionE.additionalNotes.trim())
      }
      abcdeDetails.push('E - ' + eParts.join(', '))
    }

    if (abcdeDetails.length > 0) {
      parts.push('במהלך הבדיקה: ' + abcdeDetails.join('. ') + '.')
    }

    // Part 4: Treatment
    const treatmentParts: string[] = []
    if (anamnesisData.treatment.oxygen) treatmentParts.push('חמצן')
    if (anamnesisData.treatment.bandage) treatmentParts.push('חבישה')
    if (anamnesisData.treatment.aspirin) treatmentParts.push('אספירין')
    if (anamnesisData.treatment.morphine) treatmentParts.push('מורפין')
    if (anamnesisData.treatment.otherTreatments.trim()) {
      treatmentParts.push(anamnesisData.treatment.otherTreatments.trim())
    }

    if (treatmentParts.length > 0 || anamnesisData.treatment.transferredTo.trim()) {
      let treatmentText = ''
      if (treatmentParts.length > 0) {
        treatmentText = `ניתן טיפול: ${treatmentParts.join(', ')}.`
      }
      if (anamnesisData.treatment.transferredTo.trim()) {
        if (treatmentText) treatmentText += ' '
        treatmentText += `האחריות הועברה ל${anamnesisData.treatment.transferredTo.trim()}.`
      }
      parts.push(treatmentText)
    }

    return parts.join(' ')
  }

  const saveLastAnamnesis = (text: string) => {
    if (!text.trim()) {
      return false
    }
    
    const saved: SavedAnamnesis = {
      text: text.trim(),
      timestamp: new Date().toISOString()
    }
    
    localStorage.setItem(STORAGE_KEY, JSON.stringify(saved))
    return true
  }

  const getLastAnamnesis = (): SavedAnamnesis | null => {
    const stored = localStorage.getItem(STORAGE_KEY)
    if (!stored) return null
    
    try {
      return JSON.parse(stored)
    } catch {
      return null
    }
  }

  const deleteLastAnamnesis = () => {
    localStorage.removeItem(STORAGE_KEY)
  }

  const resetForm = () => {
    Object.assign(anamnesisData, JSON.parse(JSON.stringify(initialData)))
  }

  return {
    anamnesisData,
    generateText,
    saveLastAnamnesis,
    getLastAnamnesis,
    deleteLastAnamnesis,
    resetForm
  }
}
