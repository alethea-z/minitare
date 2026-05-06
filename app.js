export function parseOperands(rawA, rawB) {
  const aText = String(rawA ?? '').trim();
  const bText = String(rawB ?? '').trim();

  if (!aText || !bText) {
    return { ok: false, error: 'Bitte beide Felder ausfüllen.' };
  }

  const a = Number(aText);
  const b = Number(bText);

  if (!Number.isFinite(a) || !Number.isFinite(b)) {
    return { ok: false, error: 'Bitte gültige Zahlen eingeben.' };
  }

  return { ok: true, a, b };
}

export function calculate(op, a, b) {
  switch (op) {
    case 'add':
      return { ok: true, value: a + b };
    case 'sub':
      return { ok: true, value: a - b };
    case 'mul':
      return { ok: true, value: a * b };
    case 'div':
      if (b === 0) {
        return { ok: false, error: 'Division durch 0 ist nicht erlaubt.' };
      }
      return { ok: true, value: a / b };
    default:
      return { ok: false, error: 'Unbekannte Operation.' };
  }
}
