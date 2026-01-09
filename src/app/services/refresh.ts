import { Injectable } from '@angular/core';
import { Subject } from 'rxjs'
@Injectable({
  providedIn: 'root',
})
export class Refresh {
  private refreshSubject$ = new Subject<void>();
  // Components can listen, Components cannot emit, This is encapsulation
  refresh$ = this.refreshSubject$.asObservable();

  triggerOnRefresh() {
    console.log("Refresh event emitted.");
    // Emit event
    this.refreshSubject$.next();
  }
}
