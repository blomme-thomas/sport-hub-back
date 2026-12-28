import { Inject, Injectable } from '@nestjs/common';
import {
  ACTIVITY_COMMENT_REPOSITORY,
  type IActivityCommentRepository,
} from '../../domain/ports/outbound/conseils.ports.js';
import { ActivityCommentDto } from '../dtos/activity-comment.dto.js';

@Injectable()
export class GetActivityCommentUseCase {
  constructor(
    @Inject(ACTIVITY_COMMENT_REPOSITORY)
    private readonly comments: IActivityCommentRepository,
  ) {}

  /**
   * Renvoie le commentaire stocké de l'activité, sans appel au modèle, ou `null` si aucun n'a été généré
   * (absence normale, pas une erreur).
   */
  async execute(activityId: string): Promise<ActivityCommentDto | null> {
    const comment = await this.comments.findByActivityId(activityId);
    return comment === null ? null : ActivityCommentDto.fromDomain(comment);
  }
}
