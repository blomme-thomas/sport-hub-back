import { ApiProperty, ApiPropertyOptional } from '@nestjs/swagger';
import { IsIn, IsOptional, Matches } from 'class-validator';
import {
  DASHBOARD_PERIODS,
  type DashboardPeriod,
} from '../../../domain/value-objects/dashboard-period.vo.js';

export class GetDashboardStatsRequestDto {
  @ApiProperty({
    type: String,
    enum: DASHBOARD_PERIODS,
    example: 'month',
    description:
      'Semaine ISO ou mois civil en cours (UTC) : week ou month. La période précédente est de même nature.',
  })
  @IsIn(DASHBOARD_PERIODS)
  period!: DashboardPeriod;

  @ApiPropertyOptional({
    type: String,
    format: 'date',
    example: '2026-11-16',
    description:
      'Jour (YYYY-MM-DD, UTC) qui désigne la semaine ISO ou le mois à afficher. Absent : aujourd’hui.',
  })
  @IsOptional()
  @Matches(/^\d{4}-\d{2}-\d{2}$/)
  date?: string;
}
