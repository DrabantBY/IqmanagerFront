export class TimerManager {
  private static instance: TimerManager;
  private timers = new Map<number, TimerInstance>();

  // eslint-disable-next-line @typescript-eslint/no-empty-function
  private constructor() {}

  static getInstance(): TimerManager {
    if (!TimerManager.instance) {
      TimerManager.instance = new TimerManager();
    }
    return TimerManager.instance;
  }

  getTimer(id: number): TimerInstance {
    if (!this.timers.has(id)) {
      this.timers.set(id, new TimerInstance(id));
    }
    return this.timers.get(id)!;
  }

  clearTimer(id: number) {
    const timer = this.timers.get(id);
    if (timer) {
      timer.stopTimer();
      this.timers.delete(id);
    }
  }
}

class TimerInstance {
  private intervalId: NodeJS.Timeout | null = null;
  private timeLeft = 0;
  private subscribers: ((timeLeft: number) => void)[] = [];

  constructor(private id: number) {}

  startTimer(duration: number, onComplete: () => void) {
    if (this.intervalId) {
      console.warn(`Timer for ID ${this.id} is already running.`);
      return;
    }

    this.timeLeft = duration;

    this.intervalId = setInterval(() => {
      this.timeLeft -= 1000;
      this.notifySubscribers();

      if (this.timeLeft <= 0) {
        this.stopTimer();
        onComplete();
      }
    }, 1000);
  }

  stopTimer() {
    if (this.intervalId) {
      clearInterval(this.intervalId);
      this.intervalId = null;
    }
    this.timeLeft = 0;
    this.notifySubscribers();
  }

  subscribe(callback: (timeLeft: number) => void) {
    this.subscribers.push(callback);
  }

  unsubscribe(callback: (timeLeft: number) => void) {
    this.subscribers = this.subscribers.filter((sub) => sub !== callback);
  }

  private notifySubscribers() {
    this.subscribers.forEach((callback) => callback(this.timeLeft));
  }
}
