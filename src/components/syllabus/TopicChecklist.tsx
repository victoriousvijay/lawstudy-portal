import { useProgress } from '../../hooks/useProgress'

interface TopicChecklistProps {
  unitId: string
  topics: string[]
}

export function TopicChecklist({ unitId, topics }: TopicChecklistProps) {
  const { isTopicComplete, toggleTopic } = useProgress()

  return (
    <ul className="space-y-2">
      {topics.map((topic, index) => {
        const topicId = `${unitId}-topic-${index + 1}`
        const checked = isTopicComplete(topicId)
        return (
          <li key={topicId}>
            <label className="flex min-h-11 cursor-pointer items-start gap-3 rounded-lg px-2 py-1.5 text-sm hover:bg-[var(--color-blush)]">
              <input
                type="checkbox"
                checked={checked}
                onChange={() => toggleTopic(topicId)}
                className="mt-0.5 h-4 w-4 shrink-0 rounded border-[var(--color-border)] text-[var(--color-maroon)] focus-visible:outline-2 focus-visible:outline-[var(--color-maroon)]"
              />
              <span
                className={
                  checked
                    ? 'text-[var(--color-muted)] line-through'
                    : 'text-[var(--color-ink)]'
                }
              >
                {topic}
              </span>
            </label>
          </li>
        )
      })}
    </ul>
  )
}
