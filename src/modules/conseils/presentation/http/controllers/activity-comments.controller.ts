import {
  Body,
  Controller,
  Get,
  HttpStatus,
  Param,
  Post,
  Put,
  Res,
} from '@nestjs/common';
import {
  ApiCreatedResponse,
  ApiNoContentResponse,
  ApiOkResponse,
  ApiOperation,
  ApiTags,
} from '@nestjs/swagger';
import { ApiProblemResponses } from '../../../../../core/filters/api-problem-responses.decorator.js';
import { GenerateActivityCommentUseCase } from '../../../application/use-cases/generate-activity-comment.use-case.js';
import { GetActivityCommentUseCase } from '../../../application/use-cases/get-activity-comment.use-case.js';
import { SaveManualActivityCommentUseCase } from '../../../application/use-cases/save-manual-activity-comment.use-case.js';
import { ActivityIdParamDto } from '../dtos/activity-id.param.dto.js';
import { ActivityCommentResponseDto } from '../dtos/activity-comment.response.dto.js';
import { SaveActivityCommentRequestDto } from '../dtos/save-activity-comment.request.dto.js';

@ApiTags('conseils')
@Controller('activities')
export class ActivityCommentsController {
  constructor(
    private readonly generateComment: GenerateActivityCommentUseCase,
    private readonly getComment: GetActivityCommentUseCase,
    private readonly saveManualComment: SaveManualActivityCommentUseCase,
  ) {}

  @Put(':id/comment')
  @ApiOperation({
    summary:
      "Remplace le commentaire de l'activité par un texte saisi à la main, sans appel au modèle. Source « saisie-manuelle », modèle vide, sans limite de longueur",
  })
  @ApiOkResponse({ type: ActivityCommentResponseDto })
  @ApiProblemResponses(400, 404)
  async saveManual(
    @Param() params: ActivityIdParamDto,
    @Body() body: SaveActivityCommentRequestDto,
  ): Promise<ActivityCommentResponseDto> {
    const dto = await this.saveManualComment.execute(params.id, body.text);
    return ActivityCommentResponseDto.fromDto(dto);
  }

  @Post(':id/comment')
  @ApiOperation({
    summary:
      "Génère le commentaire d'une activité, ou le régénère en remplaçant le précédent. Un seul appel au modèle ; sans séance rapprochée, commentaire générique sans appel",
  })
  @ApiCreatedResponse({ type: ActivityCommentResponseDto })
  @ApiProblemResponses(400, 404, 502, 503)
  async generate(
    @Param() params: ActivityIdParamDto,
  ): Promise<ActivityCommentResponseDto> {
    const dto = await this.generateComment.execute(params.id);
    return ActivityCommentResponseDto.fromDto(dto);
  }

  @Get(':id/comment')
  @ApiOperation({
    summary:
      'Renvoie le commentaire stocké de l’activité, sans appel au modèle ; 204 sans corps tant qu’aucun commentaire n’a été généré',
  })
  @ApiOkResponse({ type: ActivityCommentResponseDto })
  @ApiNoContentResponse({
    description: 'Aucun commentaire n’a encore été généré pour cette activité',
  })
  @ApiProblemResponses(400, 404)
  async get(
    @Param() params: ActivityIdParamDto,
    @Res({ passthrough: true }) response: { status(code: number): unknown },
  ): Promise<ActivityCommentResponseDto | undefined> {
    const dto = await this.getComment.execute(params.id);
    if (dto === null) {
      response.status(HttpStatus.NO_CONTENT);
      return undefined;
    }
    return ActivityCommentResponseDto.fromDto(dto);
  }
}
