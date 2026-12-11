import { describe, expect, it } from 'vitest';
import { isSessionDisciplineFamily, sportFamilyOf } from './sport-family.vo.js';

describe('sportFamilyOf', () => {
  it('classe les variantes de course, vélo et natation dans leur sport', () => {
    expect(sportFamilyOf('trail_running')).toBe('running');
    expect(sportFamilyOf('indoor_cycling')).toBe('cycling');
    expect(sportFamilyOf('open_water_swimming')).toBe('swimming');
  });

  it('classe la musculation Garmin dans le renforcement', () => {
    expect(sportFamilyOf('strength_training')).toBe('strength');
  });

  it('range tout type non listé dans « other »', () => {
    expect(sportFamilyOf('hiking')).toBe('other');
  });

  it('accepte le renforcement comme famille de séance', () => {
    expect(isSessionDisciplineFamily('strength')).toBe(true);
    expect(isSessionDisciplineFamily('other')).toBe(false);
  });
});
