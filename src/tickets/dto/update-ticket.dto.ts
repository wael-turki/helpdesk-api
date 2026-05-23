import { PartialType } from '@nestjs/swagger';
import { ApiPropertyOptional } from '@nestjs/swagger';
import { CreateTicketDto } from './create-ticket.dto';
import { TicketStatus } from '../entities/ticket.entity';

export class UpdateTicketDto extends PartialType(CreateTicketDto) {
    @ApiPropertyOptional({
        enum: TicketStatus,
        example: TicketStatus.IN_PROGRESS,
    })
    status?: TicketStatus;
}