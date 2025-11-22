export interface Activity {
  time: string;
  category: string;
  title: string;
  speaker?: string;
  type: string;
  icon: string;
}

export interface ScheduleActivities {
  mainHall: Activity[];
  workshopHall: Activity[];
}

export interface ScheduleDay {
  day: string;
  date: string;
  activities: ScheduleActivities;
}

export interface ScheduleData {
  schedule: ScheduleDay[];
}