import { DYES, PALETTES, type DyeId } from '../data/palettes'
import { useStudio } from '../store/useStudio'

function dyeLabel(id: DyeId) {
  return id.charAt(0).toUpperCase() + id.slice(1)
}

export function ColorwayRail() {
  const dye = useStudio((s) => s.dye)
  const setDye = useStudio((s) => s.setDye)
  return (
    <div
      className="rail"
      role="radiogroup"
      aria-label="Colorway"
      onKeyDown={(event) => {
        const delta = event.key === 'ArrowRight' || event.key === 'ArrowDown' ? 1 : event.key === 'ArrowLeft' || event.key === 'ArrowUp' ? -1 : 0
        if (!delta) return
        event.preventDefault()
        const index = DYES.indexOf(dye)
        const next = DYES[(index + delta + DYES.length) % DYES.length]
        setDye(next)
        event.currentTarget.querySelector<HTMLButtonElement>(`[data-choice="${next}"]`)?.focus()
      }}
    >
      {DYES.map((id) => (
        <button
          key={id}
          type="button"
          role="radio"
          data-choice={id}
          aria-checked={dye === id}
          aria-label={`${dyeLabel(id)} finish`}
          title={dyeLabel(id)}
          className={dye === id ? 'swatch on' : 'swatch'}
          style={{ background: PALETTES[id].swatch }}
          onClick={() => setDye(id)}
        />
      ))}
    </div>
  )
}
