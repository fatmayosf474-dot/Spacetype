
import { Language } from './types';

export const WORD_BANKS: Record<Language, string[]> = {
  [Language.ENGLISH]: [
    'The galaxy is a vast cluster of stars',
    'Gravity keeps the planets in their orbits',
    'Black holes have an intense gravitational pull',
    'A supernova is the explosion of a star',
    'Light travels at incredible speeds through space',
    'The sun is the center of our solar system',
    'Astronauts explore the mystery of the moon',
    'Saturn is famous for its beautiful rings',
    'Nebulas are clouds of dust and gas',
    'Mars is known as the red planet'
  ],
  [Language.ARABIC]: [
    'المجرة هي تجمع هائل من النجوم والكواكب',
    'الجاذبية تحافظ على الكواكب في مداراتها المستقرة',
    'الثقوب السوداء تملك قوة جذب لا نهائية',
    'الانفجار العظيم هو أصل نشأة هذا الكون',
    'الضوء يسافر بسرعة هائلة في فراغ الفضاء',
    'الشمس هي مركز مجموعتنا الشمسية ومصدر الطاقة',
    'رواد الفضاء يكتشفون أسرار الكواكب البعيدة',
    'كوكب زحل يتميز بحلقاته الجليدية الرائعة',
    'السدم هي سحب عملاقة من الغبار والغاز',
    'المريخ هو الكوكب الأحمر الذي يثير فضولنا'
  ],
  [Language.MIXED]: [] 
};

export const INITIAL_HEALTH = 100;
export const DAMAGE_PER_WORD = 10;
export const LASER_COLOR = '#38bdf8';
export const EXPLOSION_COLORS = ['#38bdf8', '#818cf8', '#c084fc', '#f472b6'];
