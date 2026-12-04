#!/usr/bin/env node
/**
 * Vérifie que les fichiers de traduction partagent exactement les mêmes clés.
 * Échoue (code 1) dès qu'une clé existe dans une langue et pas dans l'autre.
 *
 * Usage : npm run check:i18n
 */
import { readFile } from 'node:fs/promises';
import path from 'node:path';
import { fileURLToPath } from 'node:url';

const ROOT = path.resolve(path.dirname(fileURLToPath(import.meta.url)), '..');
const LOCALES_DIR = path.join(ROOT, 'src', 'i18n', 'locales');
const LANGUAGES = ['fr', 'en'];

function flattenKeys(value, prefix = '') {
  if (value !== null && typeof value === 'object' && !Array.isArray(value)) {
    return Object.entries(value).flatMap(([key, child]) =>
      flattenKeys(child, prefix ? `${prefix}.${key}` : key),
    );
  }

  return [prefix];
}

async function loadKeys(language) {
  const file = path.join(LOCALES_DIR, `${language}.json`);
  let raw;

  try {
    raw = await readFile(file, 'utf8');
  } catch {
    throw new Error(`Fichier introuvable : ${file}`);
  }

  try {
    return flattenKeys(JSON.parse(raw));
  } catch (error) {
    throw new Error(`JSON invalide dans ${file} : ${error.message}`, { cause: error });
  }
}

async function main() {
  const entries = await Promise.all(
    LANGUAGES.map(async (language) => [language, new Set(await loadKeys(language))]),
  );
  const keysByLanguage = new Map(entries);

  let failures = 0;

  for (const [sourceLanguage, sourceKeys] of keysByLanguage) {
    for (const targetLanguage of LANGUAGES) {
      if (sourceLanguage === targetLanguage) {
        continue;
      }

      const targetKeys = keysByLanguage.get(targetLanguage);
      if (!targetKeys) {
        continue;
      }

      const missing = [...sourceKeys].filter((key) => !targetKeys.has(key));

      if (missing.length > 0) {
        failures += missing.length;
        console.error(
          `\n${missing.length} clé(s) présente(s) dans ${sourceLanguage}.json mais absente(s) de ${targetLanguage}.json :`,
        );
        for (const key of missing) {
          console.error(`  - ${key}`);
        }
      }
    }
  }

  if (failures > 0) {
    console.error(`\nParité i18n invalide : ${failures} incohérence(s).`);
    process.exitCode = 1;
    return;
  }

  const summary = [...keysByLanguage]
    .map(([language, keys]) => `${language}: ${keys.size}`)
    .join(', ');
  console.log(`Parité i18n OK (${summary} clés).`);
}

main().catch((error) => {
  console.error(error.message);
  process.exitCode = 1;
});
