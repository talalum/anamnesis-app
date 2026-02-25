// Types and Interfaces for Anamnesis Application

export type Gender = 'בן' | 'בת'

export type ConsciousnessLevel = 'בהכרה מלאה' | 'מגיב לקול' | 'מגיב לכאב' | 'מחוסר הכרה'

export type SaturationStatus = 'תקינה' | 'לא תקינה'

export type GlucoseLevel = 'תקין' | 'היפרגליקמיה' | 'היפוגליקמיה'

export type RespiratoryStatus = 'תקינה' | 'מאומצת'

export type BloodPressureStatus = 'היפוטנסיבי' | 'נורמוטנסיבי' | 'היפרטנסיבי'

export type SkinCondition = 'תקין' | 'חיוור' | 'לח' | 'סמוק'

export type TemperatureStatus = 'חם למגע' | 'קר למגע' | 'תקין'

export interface SectionOneData {
  gender: Gender | ''
  age: number | null
  medicalHistory: string
}

export interface SectionTwoData {
  complaint: string
}

export interface SectionAData {
  consciousness: ConsciousnessLevel | ''
  airwayOpen: boolean
  additionalNotes: string
}

export interface SectionBData {
  respiratoryStatus: RespiratoryStatus | ''
  abnormalSounds: boolean
  auxiliaryMuscles: boolean
  cyanosis: boolean
  saturation: SaturationStatus | ''
  saturationValue: string
  additionalNotes: string
}

export interface SectionCData {
  radialPulse: boolean
  regularPulse: boolean
  tachycardia: boolean
  bradycardia: boolean
  bloodPressure: BloodPressureStatus | ''
  skinCondition: SkinCondition[]
  temperature: TemperatureStatus | ''
  additionalNotes: string
}

export interface SectionDData {
  oriented: boolean
  glucose: GlucoseLevel | ''
  glucoseValue: string
  equalPupils: boolean
  reactiveToLight: boolean
  fastNormal: boolean
  limbsMovement: boolean
  limbsSensation: boolean
  additionalNotes: string
}

export interface SectionEData {
  injuries: string
  additionalNotes: string
}

export interface TreatmentData {
  oxygen: boolean
  bandage: boolean
  aspirin: boolean
  morphine: boolean
  otherTreatments: string
  transferredTo: string
}

export interface AnamnesisData {
  sectionOne: SectionOneData
  sectionTwo: SectionTwoData
  sectionA: SectionAData
  sectionB: SectionBData
  sectionC: SectionCData
  sectionD: SectionDData
  sectionE: SectionEData
  treatment: TreatmentData
}

export interface SavedAnamnesis {
  text: string
  timestamp: string
}
