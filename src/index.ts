import type { Plugin } from "@opencode-ai/plugin"

// ponytail: prepends to the first text part of the user message; if a message
// has no text part (e.g. attachment-only), nothing is prepended.
const BeBriefPlugin: Plugin = async () => {
  return {
    "chat.message": async (_input, output) => {
      const parts = output.parts
      for (let i = 0; i < parts.length; i++) {
        const part = parts[i]
        if (part.type === "text") {
          part.text = "**BE BRIEF**\n\n" + part.text
          break
        }
      }
    },
  }
}

export default BeBriefPlugin
