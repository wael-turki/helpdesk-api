import { ApiProperty } from '@nestjs/swagger';
import { IsEnum, IsNotEmpty, IsString, MinLength } from 'class-validator';
import { TicketPriority } from '../entities/ticket.entity';

export class CreateTicketDto {
    @ApiProperty({ example: 'Problème de connexion' })
    @IsString()
    @IsNotEmpty()
    @MinLength(5)
    title: string;
    @ApiProperty({
        example: 'Je ne peux pas me connecter à mon compte depuis ce matin.',
    })
    @IsString()
    @IsNotEmpty()
    @MinLength(10)
    description: string;
    @ApiProperty({ example: 'Ahmed Ben Ali' })
    @IsString()
    @IsNotEmpty()
    requesterName: string;
    @ApiProperty({ enum: TicketPriority, example: TicketPriority.HIGH })
    @IsEnum(TicketPriority)
    priority: TicketPriority;
}
