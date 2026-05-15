import { Injectable } from '@nestjs/common';
import { Subject, Observable } from 'rxjs';

export interface Event {
  type: string;
  data: any;
  timestamp: Date;
}

@Injectable()
export class EventsService {
  private events = new Subject<Event>();

  emit(event: Event) {
    this.events.next(event);
  }

  getEvents(): Observable<Event> {
    return this.events.asObservable();
  }
}
