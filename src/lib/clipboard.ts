/**
 * Copie du texte dans le presse-papiers avec repli pour les contextes
 * où l'API Clipboard est indisponible ou refusée.
 */
export async function copyText(text: string): Promise<boolean> {
  const clipboard = (navigator as { clipboard?: Clipboard }).clipboard;

  if (clipboard) {
    try {
      await clipboard.writeText(text);
      return true;
    } catch {
      // On tente le repli ci-dessous.
    }
  }

  try {
    const textarea = document.createElement('textarea');
    textarea.value = text;
    textarea.setAttribute('readonly', '');
    textarea.style.position = 'fixed';
    textarea.style.opacity = '0';
    document.body.appendChild(textarea);
    textarea.select();
    // Repli requis lorsque l'API Clipboard est indisponible (contexte non sécurisé).
    // eslint-disable-next-line @typescript-eslint/no-deprecated
    const succeeded = document.execCommand('copy');
    document.body.removeChild(textarea);

    return succeeded;
  } catch {
    return false;
  }
}
