// Returns the target Date for the universal birthday timer.
// Defaults to June 22 at 00:00 local time of the nearest upcoming occurrence.
export function getUniversalTargetDate(month = 6, day = 22) {
	const now = new Date()
	let year = now.getFullYear()
	const candidate = new Date(year, month - 1, day, 0, 0, 0, 0)
	// If the candidate is already in the past for this year, use next year
	if (now > candidate) year += 1
	return new Date(year, month - 1, day, 0, 0, 0, 0)
}
