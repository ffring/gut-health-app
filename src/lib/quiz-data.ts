export const mainConcerns = [
  { id: 'fatigue', emoji: '😴', label: 'Постоянная усталость, нет энергии' },
  { id: 'weight', emoji: '⚖️', label: 'Вес стоит или растёт, диеты не помогают' },
  { id: 'skin', emoji: '🔴', label: 'Проблемы с кожей (высыпания, тусклость, акне)' },
  { id: 'bloating', emoji: '🎈', label: 'Вздутие, газы, дискомфорт в животе' },
  { id: 'anxiety', emoji: '😰', label: 'Тревожность, плохой сон, мозговой туман' },
  { id: 'child_health', emoji: '🤒', label: 'Ребёнок часто болеет' },
  { id: 'allergies', emoji: '💊', label: 'Аллергии и непереносимости, которых раньше не было' },
  { id: 'multiple', emoji: '🤷‍♀️', label: 'Несколько проблем сразу' },
];

export const microInsights: Record<string, string> = {
  fatigue: 'Интересно: усталость часто связана не с недосыпом, а с тем, как кишечник усваивает нутриенты',
  weight: 'Дело может быть не в калориях, а в том, как микрофлора расщепляет пищу',
  skin: 'Дерматологи редко смотрят на ЖКТ, а зря — кожа часто отражает то, что внутри',
  bloating: 'Вздутие — это не норма. Даже если «всегда так было»',
  anxiety: '90% серотонина — гормона спокойствия — производится в кишечнике, не в мозге',
  child_health: '80% иммунных клеток находятся в кишечнике. Слабый ЖКТ = слабый иммунитет',
  allergies: 'Новые аллергии часто связаны с повышенной проницаемостью кишечника',
  multiple: 'Это нормально — часто всё связано с одной корневой причиной',
};

export const symptoms = [
  { id: 'bloating_after_eating', label: 'Вздутие после еды' },
  { id: 'constipation', label: 'Запоры или нерегулярный стул' },
  { id: 'diarrhea', label: 'Диарея или жидкий стул' },
  { id: 'heartburn', label: 'Изжога или кислый привкус' },
  { id: 'heaviness', label: 'Тяжесть в животе' },
  { id: 'gas', label: 'Урчание, газы' },
  { id: 'sugar_cravings', label: 'Тяга к сладкому после еды' },
  { id: 'bad_breath', label: 'Неприятный запах изо рта' },
  { id: 'none', label: 'Ничего из перечисленного' },
];

export const energyLevels = [
  { id: 'good', label: 'Энергии хватает на весь день' },
  { id: 'moderate', label: 'К обеду уже устаю, но терпимо' },
  { id: 'exhausted_morning', label: 'Просыпаюсь уже уставшей, к вечеру — выжата' },
  { id: 'constant_fatigue', label: 'Постоянный упадок сил, кофе не спасает' },
];

export const skinConditions = [
  { id: 'good', label: 'Всё хорошо, кожа чистая' },
  { id: 'periodic_breakouts', label: 'Периодические высыпания' },
  { id: 'constant_problems', label: 'Постоянные проблемы (акне, тусклость, сухость)' },
  { id: 'eczema', label: 'Экзема, псориаз или дерматит' },
];

export const waterIntakeLevels = [
  { id: 'less_than_3', label: 'Меньше 3 стаканов' },
  { id: '3_5', label: '3–5 стаканов' },
  { id: '6_8', label: '6–8 стаканов' },
  { id: 'more_than_8', label: 'Больше 8 стаканов' },
];

export const junkFoodFrequency = [
  { id: 'daily', label: 'Почти каждый день' },
  { id: '2_3_times_week', label: '2–3 раза в неделю' },
  { id: 'once_a_week', label: 'Раз в неделю или реже' },
  { id: 'never', label: 'Практически никогда' },
];

export const previousAttempts = [
  { id: 'diets', label: 'Диеты и ограничения в питании' },
  { id: 'vitamins', label: 'Витамины или БАДы из аптеки / iHerb' },
  { id: 'gastroenterologist', label: 'Обращение к гастроэнтерологу' },
  { id: 'probiotics', label: 'Пробиотики' },
  { id: 'detox', label: 'Детокс-программы' },
  { id: 'folk_remedies', label: 'Народные средства' },
  { id: 'nothing', label: 'Ничего не пробовала' },
];

export const ageRanges = ['18–24', '25–30', '31–35', '36–40', '41–50', '50+'];

export const loadingMessages = [
  { min: 0, max: 15, text: 'Анализируем твои симптомы...' },
  { min: 15, max: 30, text: 'Оцениваем состояние микрофлоры...' },
  { min: 30, max: 45, text: 'Проверяем ось кишечник-мозг...' },
  { min: 45, max: 60, text: 'Рассчитываем ферментную активность...' },
  { min: 60, max: 75, text: 'Составляем персональные рекомендации...' },
  { min: 75, max: 90, text: 'Подбираем программу восстановления...' },
  { min: 90, max: 100, text: 'Финализируем отчёт...' },
];
