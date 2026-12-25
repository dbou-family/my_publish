// Correction à la demande dans le formulaire d’édition.
function setupRecipeCorrection() {
  const form = document.querySelector('#recipeForm');
  if (!form) return;
  const fields = ['fName', 'fDescription', 'fIngredients', 'fSteps']
    .map(id => document.getElementById(id));
  const section = document.createElement('div');
  section.className = 'field full recipe-correction';
  section.innerHTML = `
    <button type="button" class="small-action recipe-correction-button" id="checkRecipeText">
      <svg viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="1.8" stroke-linecap="round" stroke-linejoin="round" aria-hidden="true">
        <path d="M3 16 8 4l5 12M5 12h6M13 18l3 3 6-7"/>
      </svg>
      <span>Corriger les fautes</span>
    </button>
    <small>Vérification en français via LanguageTool. Les textes sont envoyés à ce service avec votre accord.</small>
    <div class="correction-results" aria-live="polite"></div>`;
  form.querySelector('.form-footer').before(section);
  const button = section.querySelector('button');
  const results = section.querySelector('.correction-results');
  const snapshot = () => fields.map(field => field.value);

  button.onclick = async () => {
    const values = snapshot();
    const text = values.join('\n\n');
    results.replaceChildren();
    if (!text.trim()) {
      results.textContent = 'Saisissez du texte à vérifier.';
      return;
    }
    if (new TextEncoder().encode(text).length > 20000) {
      results.textContent = 'Le texte dépasse la limite de 20 000 octets du service.';
      return;
    }
    if (!confirm('Envoyer le nom, la description, les ingrédients et les étapes à LanguageTool pour vérifier les fautes ?')) return;
    button.disabled = true;
    results.textContent = 'Vérification en cours…';
    const controller = new AbortController();
    const timeout = setTimeout(() => controller.abort(), 20000);
    try {
      const body = new URLSearchParams({ text, language: 'fr' });
      const response = await fetch('https://api.languagetool.org/v2/check', {
        method: 'POST', body, signal: controller.signal
      });
      if (!response.ok) throw new Error('Service indisponible ou limite atteinte.');
      const data = await response.json();
      if (!Array.isArray(data.matches)) throw new Error('Réponse du service invalide.');
      if (snapshot().some((value, i) => value !== values[i])) {
        results.textContent = 'Le texte a changé pendant la vérification. Relancez la correction.';
        return;
      }
      let start = 0;
      const ranges = values.map(value => {
        const range = { start, end: start + value.length };
        start = range.end + 2;
        return range;
      });
      const suggestions = data.matches.flatMap(match => {
        const index = ranges.findIndex(range =>
          match.offset >= range.start && match.offset + match.length <= range.end);
        const replacements = (match.replacements || []).slice(0, 5).map(item => item.value);
        if (index < 0 || !replacements.length || !Number.isInteger(match.offset) || !Number.isInteger(match.length)) return [];
        return [{ index, offset: match.offset - ranges[index].start, length: match.length,
          original: text.slice(match.offset, match.offset + match.length), replacements, message: match.message }];
      });
      results.replaceChildren();
      if (!suggestions.length) {
        results.textContent = 'Aucune correction proposée.';
        return;
      }
      const intro = document.createElement('p');
      intro.textContent = 'Choisissez les corrections à appliquer.';
      results.append(intro);
      const choices = suggestions.map(suggestion => {
        const row = document.createElement('div');
        row.className = 'correction-row';
        const label = document.createElement('label');
        const check = document.createElement('input');
        check.type = 'checkbox';
        check.checked = true;
        label.append(check, document.createTextNode(' ' + suggestion.original + ' → '));
        const select = document.createElement('select');
        select.setAttribute('aria-label', 'Correction de ' + suggestion.original);
        suggestion.replacements.forEach(value => {
          const option = document.createElement('option');
          option.value = value;
          option.textContent = value || '(supprimer)';
          select.append(option);
        });
        const detail = document.createElement('small');
        detail.textContent = suggestion.message;
        row.append(label, select, detail);
        results.append(row);
        return { suggestion, check, select };
      });
      const apply = document.createElement('button');
      apply.type = 'button';
      apply.className = 'small-action';
      apply.textContent = 'Appliquer les corrections choisies';
      apply.onclick = () => {
        if (snapshot().some((value, i) => value !== values[i])) {
          results.textContent = 'Le texte a changé. Relancez la correction.';
          return;
        }
        const next = [...values];
        const ends = values.map(value => value.length);
        choices.filter(choice => choice.check.checked)
          .sort((a, b) => b.suggestion.offset - a.suggestion.offset)
          .forEach(({ suggestion: s, select }) => {
            if (s.offset + s.length > ends[s.index]) return;
            const value = next[s.index];
            next[s.index] = value.slice(0, s.offset) + select.value + value.slice(s.offset + s.length);
            ends[s.index] = s.offset;
          });
        fields.forEach((field, i) => {
          field.value = next[i];
          field.dispatchEvent(new Event('input', { bubbles: true }));
        });
        results.textContent = 'Corrections appliquées au formulaire. Enregistrez pour conserver les modifications.';
      };
      results.append(apply);
    } catch (error) {
      results.textContent = 'Vérification impossible. Vérifiez la connexion et réessayez.';
    } finally {
      clearTimeout(timeout);
      button.disabled = false;
    }
  };
}
