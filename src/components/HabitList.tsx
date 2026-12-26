import { useHabits } from "../context/useHabits"
import { Button } from "./Button"
import { format, isFuture, isSameDay, subDays } from "date-fns"

type Habit = {
    id: string
    name: string
    completedDates: Date[]
}

function getStreak(completedDates: Date[]) {
    let streak = 0
    let date = new Date()

    while (completedDates.some(completedDate => isSameDay(completedDate, date))) {
        streak++
        date = subDays(date, 1)
    }
    return streak
}

export function HabitList({ visibleDates }: { visibleDates: Date[] }) {
  const { habits } = useHabits()
  if (habits.length === 0) return <p className="text-center text-zinc-500 py-12">No habits yet. Add one above to get started!</p>
  return (
    <div className="flex flex-col gap-3">
      {habits.map(habit => <HabitItem key={habit.id} habit={habit} visibleDates={visibleDates} />)}
    </div>
  )
}

function HabitItem({ habit, visibleDates }: { habit: Habit; visibleDates: Date[] }) {
  const { deleteHabit, toggleHabit } = useHabits()
  const streak = getStreak(habit.completedDates)

    return (
        <div className="rounded-xl bg-zinc-800 p-4 flex flex-col gap-3">
            <div className="flex items-center justify-between">
                <div className="flex items-center gap-3">
                    <span className="font-medium">{habit.name}</span>
                    {streak !== 0 && <span className="text-sm text-amber-400">🔥 {streak}</span>}
                </div>
                <Button onClick={() => deleteHabit(habit.id)} variant="ghost-destructive" className="text-sm">Delete</Button>
            </div>
            <div className="flex gap-1.5">
                {visibleDates.map(date => (
                    <Button
                        className="flex flex-1 flex-col items-center gap-0.5 rounded-lg text-xs"
                        key={date.toISOString()}
                        disabled={isFuture(date)}
                        onClick={() => toggleHabit(habit.id, date)}
                        variant={habit.completedDates.some(completedDate => isSameDay(date, completedDate)) ? "primary" : "secondary"}
                    >
                        <span className="font-medium">{format(date, "EEE")}</span>
                        <span>{format(date, "d")}</span>
                    </Button>
                ))}
            </div>
        </div>
    )
}