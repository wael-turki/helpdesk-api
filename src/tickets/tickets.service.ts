import { Injectable, NotFoundException } from '@nestjs/common';
import {
    Ticket,
    TicketStatus,
} from './entities/ticket.entity';
import { CreateTicketDto } from './dto/create-ticket.dto';

import { UpdateTicketDto } from './dto/update-ticket.dto';


@Injectable()
export class TicketsService {
    private tickets: Ticket[] = [];
    private idCounter = 1;
    create(createTicketDto: CreateTicketDto): Ticket {
        const ticket: Ticket = {
            id: this.idCounter++,
            ...createTicketDto,
            status: TicketStatus.OPEN,
            createdAt: new Date(),
        };
        this.tickets.push(ticket);
        return ticket;
    }
    findAll(): Ticket[] {
        return this.tickets;
    }
    findOne(id: number): Ticket {
        const ticket = this.tickets.find((item) => item.id === id);
        if (!ticket) {
            throw new NotFoundException(`Ticket with ID ${id} not found`);
        }
        return ticket;
    }
    update(id: number, updateTicketDto: UpdateTicketDto): Ticket {
        const ticket = this.findOne(id);
        Object.assign(ticket, updateTicketDto);
        return ticket;
    }
    remove(id: number): { message: string } {
        const ticket = this.findOne(id);
        this.tickets = this.tickets.filter((item) => item.id !== ticket.id);
        return {
            message: `Ticket with ID ${id} deleted successfully`,
        };
    }
}