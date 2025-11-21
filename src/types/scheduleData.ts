// src/data/types/scheduleData.ts
export interface Activity {
  time: string;
  category: string;
  title: string;
  speaker?: string;
  type: string;
  icon: string;
}

export interface ScheduleDay {
  day: string;
  date: string;
  activities: Activity[];
}

export interface ScheduleData {
  schedule: ScheduleDay[];
}
