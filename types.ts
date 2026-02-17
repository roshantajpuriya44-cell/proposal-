
export enum AppStage {
  LANDING = 'LANDING',
  INTRO = 'INTRO',
  HEARTBEAT = 'HEARTBEAT',
  STORY = 'STORY',
  CINEMA = 'CINEMA',
  COUNTDOWN = 'COUNTDOWN',
  LETTER = 'LETTER',
  PROPOSAL = 'PROPOSAL',
  PROMISE = 'PROMISE'
}

export interface TimelineEvent {
  title: string;
  date: string;
  description: string;
  image: string;
}

export interface Memory {
  url: string;
  caption: string;
}
