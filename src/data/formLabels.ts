export const HERO_LABELS = {
  name: { label: 'Имя', maxLength: 12 },
  race: { label: 'Раса', maxLength: 10 },
  heroclass: { label: 'Класс', maxLength: 10 },
  subclass: { label: 'Подкласс', maxLength: 15 },
  level: { label: 'Уровень', maxLength: 2 },
  avatar_file: { label: 'Аватар' },
  avatar_url: { label: 'Аватар (URL)', maxLength: 50 },
}

export const COMBAT_LABELS = {
  hp_current: 'Текущие HP',
  hp_max: 'Макс HP',
  hp_temp: 'Временные HP',
  armor: 'Класс брони',
  initiative: 'Инициатива',
  speed: 'Скорость',
}

export const STATS_LABELS = {
  strength: 'Сила',
  dexterity: 'Ловкость',
  constitution: 'Телосложение',
  intelligence: 'Интеллект',
  wisdom: 'Мудрость',
  charisma: 'Харизма',
  proficiency_bonus: 'Бонус мастерства',
}


export const SKILL_LABELS = [
  { key: 'acrobatics', label: 'Акробатика', stat_key: 'dexterity' },
  { key: 'investigation', label: 'Анализ', stat_key: 'intelligence' },
  { key: 'athletics', label: 'Атлетика', stat_key: 'strength' },
  { key: 'perception', label: 'Внимательность', stat_key: 'wisdom' },
  { key: 'survival', label: 'Выживание', stat_key: 'wisdom' },
  { key: 'performance', label: 'Выступление', stat_key: 'charisma' },
  { key: 'intimidation', label: 'Запугивание', stat_key: 'charisma' },
  { key: 'history', label: 'История', stat_key: 'intelligence' },
  { key: 'sleight_of_hand', label: 'Ловкость рук', stat_key: 'dexterity' },
  { key: 'arcana', label: 'Магия', stat_key: 'intelligence' },
  { key: 'medicine', label: 'Медицина', stat_key: 'wisdom' },
  { key: 'deception', label: 'Обман', stat_key: 'charisma' },
  { key: 'nature', label: 'Природа', stat_key: 'intelligence' },
  { key: 'insight', label: 'Проницательность', stat_key: 'wisdom' },
  { key: 'religion', label: 'Религия', stat_key: 'intelligence' },
  { key: 'stealth', label: 'Скрытность', stat_key: 'dexterity' },
  { key: 'persuasion', label: 'Убеждение', stat_key: 'charisma' },
  { key: 'animal_handling', label: 'Уход за животными', stat_key: 'wisdom' },
]

export const SAVING_THROW_LABELS = [
  { key: 'strength', label: 'Сила' },
  { key: 'dexterity', label: 'Ловкость' },
  { key: 'constitution', label: 'Телосложение' },
  { key: 'intelligence', label: 'Интеллект' },
  { key: 'wisdom', label: 'Мудрость' },
  { key: 'charisma', label: 'Харизма' },
]
