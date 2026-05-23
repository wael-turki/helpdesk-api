import {
    Body,
    Controller,
    Delete,
    Get,
    Param,
    ParseIntPipe,
    Patch,
    Post,
} from '@nestjs/common';
import {
    ApiBody,
    ApiOperation,
    ApiParam,
    ApiResponse,
    ApiTags,
} from '@nestjs/swagger';
import { TicketsService } from './tickets.service';
import { CreateTicketDto } from './dto/create-ticket.dto';
import { UpdateTicketDto } from './dto/update-ticket.dto';
import { Ticket } from './entities/ticket.entity';


@ApiTags('tickets')
@Controller('tickets')
export class TicketsController {
    constructor(private readonly ticketsService: TicketsService) { }
    @Post()
    @ApiOperation({ summary: 'Créer un nouveau ticket de support' })
    @ApiBody({ type: CreateTicketDto })
    @ApiResponse({
        status: 201,
        description: 'Ticket créé avec succès',
        type: Ticket,
    })
    create(@Body() createTicketDto: CreateTicketDto): Ticket {
        return this.ticketsService.create(createTicketDto);
    }
    @Get()
    @ApiOperation({ summary: 'Afficher tous les tickets' })
    @ApiResponse({
        status: 200,
        description: 'Liste des tickets',
        type: [Ticket],
    })
    findAll(): Ticket[] {
        return this.ticketsService.findAll();
    }
    @Get(':id')
    @ApiOperation({ summary: 'Afficher un ticket par ID' })
    @ApiParam({
        name: 'id',
        example: 1,
        description: 'ID du ticket',
    })
    @ApiResponse({
        status: 200,
        description: 'Ticket trouvé',
        type: Ticket,
    })
    @ApiResponse({
        status: 404,
        description: 'Ticket introuvable',
    })
    findOne(@Param('id', ParseIntPipe) id: number): Ticket {
        return this.ticketsService.findOne(id);
    }
    @Patch(':id')
    @ApiOperation({ summary: 'Modifier un ticket' })
    @ApiParam({
        name: 'id',
        example: 1,
        description: 'ID du ticket',
    })
    @ApiBody({ type: UpdateTicketDto })
    @ApiResponse({
        status: 200,
        description: 'Ticket modifié avec succès',
        type: Ticket,
    })
    update(
        @Param('id', ParseIntPipe) id: number,
        @Body() updateTicketDto: UpdateTicketDto,
    ): Ticket {
        return this.ticketsService.update(id, updateTicketDto);
    }
    @Delete(':id')
    @ApiOperation({ summary: 'Supprimer un ticket' })
    @ApiParam({
        name: 'id',
        example: 1,
        description: 'ID du ticket',
    })
    @ApiResponse({
        status: 200,
        description: 'Ticket supprimé avec succès',
    })
    remove(@Param('id', ParseIntPipe) id: number): { message: string } {
        return this.ticketsService.remove(id);
    }
}