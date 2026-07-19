import type { Plugin } from "@opencode-ai/plugin"

// ponytail: appends to the last text part of the user message; if a message
// has no text part (e.g. attachment-only), nothing is appended.
const BeBriefPlugin: Plugin = async () => {
  return {
    "chat.message": async (_input, output) => {
      const parts = output.parts
      for (let i = parts.length - 1; i >= 0; i--) {
        const part = parts[i]
        if (part.type === "text") {
          part.text += "\n\n**BE BRIEF**"
          break
        }
      }
    },
  }
}

export default BeBriefPlugin
