/**
 * For a try: scroll the preview's box so the pinned section is `fraction` of
 * the way across (0 to 1). Waits for the section to be measured first.
 */
export const crossSection = (stage: HTMLElement, fraction: number) => {
  const box = stage.querySelector<HTMLElement>('.stage')!
  const section = box.querySelector<HTMLElement>('[data-horizontal-scroll]')!
  requestAnimationFrame(() =>
    requestAnimationFrame(() => {
      const top = section.getBoundingClientRect().top - box.getBoundingClientRect().top + box.scrollTop
      const travel = section.offsetHeight - box.clientHeight
      box.scrollTo({ top: top + travel * fraction, behavior: 'instant' })
    })
  )
}
