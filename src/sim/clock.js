/**
 * The tank's clock and the feeder's timetable.
 *
 * Nobody sees this clock. It only paces the day: when the feeder turns, and
 * when the animals that have learned the hours start to gather.
 */

import { CLOCK } from '../config.js';

export const HOURS_PER_DAY = 24;

/** How long before a meal the animals that know the hour start to gather, in tank hours. */
const GATHERING_TIME = 0.28;

/** Tank hours that pass in `seconds` of simulated time. */
export function hoursIn(seconds) {
  return (seconds * CLOCK.tankMinutesPerSecond) / 60;
}

/** Seconds of simulated time that make up `hours` on the tank's clock. */
export function secondsIn(hours) {
  return (hours * 60) / CLOCK.tankMinutesPerSecond;
}

/** The age of the tank in days, as one number: day 1 at midnight is 0. */
export function ageInDays(state) {
  return state.day - 1 + state.hour / HOURS_PER_DAY;
}

/**
 * Moves the clock of `state` forward by `hours`.
 *
 * @returns {number} how many midnights went by
 */
export function advanceClock(state, hours) {
  const sinceFirstDay = (state.day - 1) * HOURS_PER_DAY + state.hour + hours;
  const day = Math.floor(sinceFirstDay / HOURS_PER_DAY) + 1;
  const midnights = day - state.day;

  state.hour = sinceFirstDay - (day - 1) * HOURS_PER_DAY;
  state.day = day;
  return midnights;
}

/** How many meals the feeder has dropped by this moment, counted from the first day. */
export function mealsDueBy(day, hour) {
  let today = 0;
  for (const time of CLOCK.mealTimes) {
    if (time <= hour) today++;
  }
  return (day - 1) * CLOCK.mealTimes.length + today;
}

/** True in the last minutes before one of `hours` comes round. */
export function isComingUp(hours, now) {
  for (const hour of hours) {
    const wait = hour - now;
    if (wait > 0 && wait < GATHERING_TIME) return true;
  }
  return false;
}
