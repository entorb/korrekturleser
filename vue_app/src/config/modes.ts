/**
 * Mode configuration for text improvement
 *
 * AUTO-GENERATED - DO NOT EDIT MANUALLY
 * Generated via scripts/gen_mode_descriptions.py from shared/mode_configs.py
 *
 */

import type { TextRequest } from "@/api"

/** All supported mode values */
export type TextMode = TextRequest["mode"]

/** All available mode values */
const ALL_MODES: TextMode[] = [
  "correct",
  "improve",
  "summarize",
  "expand",
  "translate_de",
  "translate_en",
  "translate_platt",
  "translate_fraenk",
  "factcheck",
  "custom",
]

// Mode descriptions mapping (auto-generated from backend)
const MODE_DESCRIPTIONS: Record<TextMode, string> = {
  correct: "Korrigiere",
  improve: "Verbessere",
  summarize: "Text -> Stichwörter",
  expand: "Stichwörter -> Text",
  translate_de: "Übersetzen -> DE",
  translate_en: "Übersetzen -> EN",
  translate_platt: "Übersetzen -> Platt",
  translate_fraenk: "Übersetzen -> Fränkisch",
  factcheck: "Faktencheck",
  custom: "Freitext Anweisung",
}

/**
 * Get all available modes (auto-generated from enum)
 */
export function getAvailableModes(): TextMode[] {
  return ALL_MODES
}

/**
 * Get all mode descriptions as a record
 */
export function getModeDescriptions(): Record<string, string> {
  return MODE_DESCRIPTIONS
}
