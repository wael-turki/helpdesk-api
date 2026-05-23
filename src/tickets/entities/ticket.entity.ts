import { ApiProperty } from '@nestjs/swagger';
export enum TicketPriority {
    LOW = 'LOW',
    MEDIUM = 'MEDIUM',
    HIGH = 'HIGH',
}
export enum TicketStatus {
    OPEN = 'OPEN',
    IN_PROGRESS = 'IN_PROGRESS',
    RESOLVED = 'RESOLVED',
}
export class Ticket {
    @ApiProperty({ example: 1 })
    id: number;

    @ApiProperty({ example: 'Problème de connexion' })
    title: string;

    @ApiProperty({
        example: 'Je ne peux pas me connecter à mon compte depuis ce matin.',
    })
    description: string;

    @ApiProperty({ example: 'Ahmed Ben Ali' })
    requesterName: string;

    @ApiProperty({ enum: TicketPriority, example: TicketPriority.HIGH })
    priority: TicketPriority;

    @ApiProperty({ enum: TicketStatus, example: TicketStatus.OPEN })
    status: TicketStatus;
    
    @ApiProperty({ example: '2026-05-05T10:30:00.000Z' })
    createdAt: Date;
}