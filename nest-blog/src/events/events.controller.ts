import { Controller, Sse } from '@nestjs/common';
import { Observable, map } from 'rxjs';
import { EventsService, Event } from './events.service';

@Controller('events')
export class EventsController {
  constructor(private readonly eventsService: EventsService) {}

  @Sse('stream')
  sse(): Observable<MessageEvent> {
    return this.eventsService.getEvents().pipe(
      map((event: Event) => ({
        data: JSON.stringify(event),
        type: event.type,
      } as MessageEvent)),
    );
  }
}
