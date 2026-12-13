/** Where the card gets the time. The dev page and tests swap `now` to show any moment. */
export const clock = {
  now: (): Date => new Date(),
};
