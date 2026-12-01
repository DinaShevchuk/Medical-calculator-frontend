export interface Drug {
  id: number
  title: string
  description: string
  image_key: string | null
  video_key: string | null
  adult_dose: number
  concentration: number
  like_count: number
  is_mine?: boolean
  is_liked?: boolean
}

export const DRUGS_MOCK: Drug[] = [
  { id: 1, title: 'Парацетамол', description: 'Жаропонижающее и обезболивающее средство. Учебные данные.', image_key: 'https://picsum.photos/seed/drug1/400/600', video_key: null, adult_dose: 15, concentration: 2.4, like_count: 12 },
  { id: 2, title: 'Ибупрофен', description: 'Противовоспалительное и жаропонижающее средство. Учебные данные.', image_key: null, video_key: null, adult_dose: 10, concentration: 2.0, like_count: 7 },
  { id: 3, title: 'Амоксициллин', description: 'Антибиотик широкого спектра действия. Учебные данные.', image_key: 'https://picsum.photos/seed/drug3/400/600', video_key: null, adult_dose: 40, concentration: 5.0, like_count: 4 },
  { id: 4, title: 'Цефиксим', description: 'Антибиотик для лечения инфекций дыхательных путей. Учебные данные.', image_key: null, video_key: null, adult_dose: 8, concentration: 2.0, like_count: 3 },
  { id: 5, title: 'Азитромицин', description: 'Антибиотик из группы макролидов. Учебные данные.', image_key: null, video_key: null, adult_dose: 10, concentration: 4.0, like_count: 9 },
  { id: 6, title: 'Сальбутамол', description: 'Средство для расширения бронхов. Учебные данные.', image_key: null, video_key: null, adult_dose: 2, concentration: 0.1, like_count: 1 },
]
