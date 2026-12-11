# Notes

Write here anything the task asks you to write: an explanation, a list, a review.
If the task asks for nothing written, leave this file as it is.


A few TypeScript helpers an AI assistant wrote, with tests that pass. Find out whether they are actually correct. List the problems you find, fix the ones that matter and add tests that prove each fix. Tell us how you checked the AI’s work

Issues found:
The formatDuration function doesn't account for a format where hours apply. It will always return minutes and seconds even when it ms argument holds enough minutes to display hours.