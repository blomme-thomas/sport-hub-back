/** Famille de sport affichée dans la répartition : course, vélo, natation, ou tout le reste. */
export const SPORT_FAMILIES = [
  'running',
  'cycling',
  'swimming',
  'strength',
  'other',
] as const;

export type SportFamily = (typeof SPORT_FAMILIES)[number];

const RUNNING_TYPES: readonly string[] = [
  'running',
  'trail_running',
  'treadmill_running',
  'track_running',
];

const CYCLING_TYPES: readonly string[] = [
  'cycling',
  'road_biking',
  'indoor_cycling',
  'virtual_ride',
  'gravel_cycling',
  'mountain_biking',
  'e_bike_fitness',
];

const SWIMMING_TYPES: readonly string[] = [
  'swimming',
  'lap_swimming',
  'open_water_swimming',
];

const STRENGTH_TYPES: readonly string[] = ['strength_training'];

/** Famille d'un type d'activité Garmin ; tout type non listé (randonnée, marche…) est « other ». */
export function sportFamilyOf(type: string): SportFamily {
  if (RUNNING_TYPES.includes(type)) return 'running';
  if (CYCLING_TYPES.includes(type)) return 'cycling';
  if (SWIMMING_TYPES.includes(type)) return 'swimming';
  if (STRENGTH_TYPES.includes(type)) return 'strength';
  return 'other';
}

/** Disciplines proposées pour une séance : la famille, pas le type Garmin. Les types d'une famille sont regroupés. */
export const SESSION_DISCIPLINE_FAMILIES = [
  'running',
  'cycling',
  'swimming',
  'strength',
] as const satisfies readonly SportFamily[];

export type SessionDisciplineFamily =
  (typeof SESSION_DISCIPLINE_FAMILIES)[number];

export const SESSION_DISCIPLINE_LABELS: Record<
  SessionDisciplineFamily,
  string
> = {
  running: 'Course',
  cycling: 'Vélo',
  swimming: 'Natation',
  strength: 'Renforcement',
};

export function isSessionDisciplineFamily(
  value: string,
): value is SessionDisciplineFamily {
  return (SESSION_DISCIPLINE_FAMILIES as readonly string[]).includes(value);
}
