import type { PlasmoCSConfig } from "plasmo"

export const config: PlasmoCSConfig = {
  matches: ["https://canvas.ucdavis.edu/courses/*"]
}

export default function StudentHubButton() {
  return (
    <button style={{ padding: "8px 12px", background: "#005A9C", color: "white", borderRadius: "4px" }}>
      Find Study Groups
    </button>
  )
}

export const getInlineAnchor = async () => document.querySelector("#section-tabs")
