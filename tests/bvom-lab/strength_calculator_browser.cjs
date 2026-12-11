'use strict';

const strict = require('node:assert/strict');
let assertions = 0;
const assert = Object.fromEntries(['equal', 'deepEqual', 'notEqual', 'notDeepEqual', 'ok'].map(method =>
  [method, (...args) => { strict[method](...args); assertions++; }]));
const P = require('../monkey-v304/platform.cjs');
const bb2 = require('./fixtures/bb2-android-history-shape.json').data;
const names = ['Squat', 'Bench Press', 'Prone Row', 'Deadlift', 'Overhead Press'];
const labels = {
  en: ['Squat', 'Bench Press', 'Row', 'Deadlift', 'Press'],
  ja: ['スクワット', 'ベンチプレス', 'ロウ', 'デッドリフト', 'プレス']
};
const profileLabels = {
  en: ['Male', 'Female', 'Not sure — just give me the weights', 'Custom'],
  ja: ['男性', '女性', 'わからない — 重量の計算はおまかせ', 'カスタム']
};
const ratioDefaults = ['75', '75', '125', '50'];
const customRatios = ['63.25', '84.5', '134.25', '62.5'];
const ratioFields = page => page.locator('#calculator [data-calculator-ratio]');
const ratioValues = page => ratioFields(page).evaluateAll(fields => fields.map(field => field.value));
const empty = Array(5).fill('—');
const tab = (page, name) => page.locator(`.tab[data-tab="${name}"]`).click();
const input = page => page.locator('#calculatorSquat');
const profile = (page, choice) => page.locator(`#calculator [data-calculator-profile="${choice}"]`);
const selectedProfile = page => page.locator('#calculator [data-calculator-profile][aria-pressed="true"]')
  .getAttribute('data-calculator-profile');
const results = page => page.locator('#calculator [data-calculator-weight]').allTextContents();
const snapshot = page => page.evaluate(() => ({
  memory: JSON.stringify(state),
  stored: localStorage.getItem('bvom_data'),
  cloud: JSON.stringify(bvomCloudPayload())
}));

async function checkWeights(page, fixture) {
  await tab(page, 'calculator');
  assert.equal(await selectedProfile(page), 'female');
  assert.deepEqual(await results(page), empty);
  await input(page).fill(String(fixture.squat));

  for (const choice of ['female', 'male', 'unsure']) {
    await profile(page, choice).click();
    assert.equal(await selectedProfile(page), choice);
    assert.equal(await page.locator('#calculator [data-calculator-ratio]:visible').count(), 0);
    const activeProfile = choice === 'unsure' ? 'male' : choice;
    const expected = fixture[activeProfile].map(weight => weight + ' ' + fixture.unit);
    assert.deepEqual(await results(page), expected);

    // Compare the actual guided form followed by Starting Setup's commit-time rounding.
    const setup = await page.evaluate(({ names, activeProfile, squat }) => {
      const current = state;
      try {
        state = { ...current, profile: activeProfile, weights: { ...current.weights, Squat: squat } };
        const doc = new DOMParser().parseFromString(guidedHTML(), 'text/html');
        return names.map(n => fmt(roundFor(n, doc.querySelector(`.startw[data-name="${n}"]`).value)) + ' ' + unitLabel());
      } finally {
        state = current;
      }
    }, { names, activeProfile, squat: fixture.squat });
    assert.deepEqual(await results(page), setup);
  }

  await profile(page, 'custom').click();
  assert.deepEqual(await ratioValues(page), ratioDefaults);
  assert.equal(await page.locator('.bvomCalculatorRatio').first().textContent(), '100%');
  const fields = ratioFields(page);
  for (const [i, ratio] of customRatios.entries()) await fields.nth(i).fill(ratio);
  const expectedCustom = fixture.custom.map(weight => weight + ' ' + fixture.unit);
  assert.deepEqual(await results(page), expectedCustom);
  await fields.first().fill('100');
  const benchChanged = await results(page);
  assert.notEqual(benchChanged[1], expectedCustom[1]);
  assert.deepEqual(benchChanged.slice(2), expectedCustom.slice(2), 'changing Bench leaves Row and the other lifts alone');
  await fields.first().fill(customRatios[0]);
  for (const invalid of ['', '-12', '0']) {
    await fields.nth(1).fill(invalid);
    assert.equal(await fields.nth(1).getAttribute('aria-invalid'), 'true');
    assert.deepEqual(await results(page), expectedCustom.map((weight, i) => i === 2 ? '—' : weight));
  }
  await fields.nth(1).fill('');
  await fields.nth(1).press('e');
  assert.equal(await fields.nth(1).getAttribute('aria-invalid'), 'true');
  await tab(page, 'workout');
  await tab(page, 'calculator');
  assert.deepEqual(await ratioValues(page), customRatios, 'invalid ratios did not overwrite saved values');
  assert.deepEqual(await results(page), expectedCustom);
  await profile(page, 'male').click();
  await profile(page, 'custom').click();
  assert.deepEqual(await ratioValues(page), customRatios);
  await profile(page, 'unsure').click();

  await input(page).fill('100');
  assert.notDeepEqual(await results(page), fixture.male.map(weight => weight + ' ' + fixture.unit));
  for (const invalid of ['0', '-1', '1.7e308']) {
    await input(page).fill(invalid);
    assert.equal(await input(page).getAttribute('aria-invalid'), 'true');
    assert.deepEqual(await results(page), empty);
  }
  await input(page).fill('');
  await input(page).press('e');
  assert.equal(await input(page).getAttribute('aria-invalid'), 'true');
  await input(page).fill('');
  assert.equal(await input(page).getAttribute('aria-invalid'), null);
  assert.deepEqual(await results(page), empty);
}

(async () => {
  const server = await P.start();
  try {
    for (const fixture of [
      { unit: 'kg', squat: 81.3, standard: [2.5, 5], micro: [0.25], male: [80, 61, 60, 101.5, 40], female: [80, 49, 50, 97.5, 35], custom: [80, 51.5, 70, 109, 50] },
      { unit: 'lb', squat: 137.4, standard: [5, 10], micro: [1.25], male: [140, 102.5, 100, 172.5, 70], female: [140, 82.5, 80, 165, 50], custom: [140, 87.5, 120, 185, 90] },
      { unit: 'lb', squat: 137.4, standard: [], micro: [], male: [135, 105, 105, 170, 70], female: [135, 80, 80, 165, 55], custom: [135, 85, 115, 185, 85] }
    ]) {
      const config = { name: 'calculator-equipment', mode: 'lprpt', width: 390 };
      const data = P.fixture(config);
      Object.assign(data, {
        profile: 'female', profileLabel: fixture.unit === 'kg' ? 'No idea' : 'Female', unit: fixture.unit,
        enabledStandard: fixture.standard, enabledMicro: fixture.micro
      });
      data.plateMode['Bench Press'] = data.plateMode.Deadlift = 'micro';
      const { page, context } = await server.device(config, { data });
      const before = await snapshot(page);
      await checkWeights(page, fixture);
      assert.deepEqual(await snapshot(page), before);
      await context.close();
    }
    console.log('PASS guided preset parity, independent decimal ratios, kg/lb plate steps, profile switching, and invalid input');

    for (const mode of ['lprpt', 'hlm', 'fourday', 'free', 'bodybuilding', 'bb2']) {
      const config = { name: 'calculator-' + mode, mode, width: 390 };
      const data = mode === 'bb2' ? structuredClone(bb2) : P.fixture(config);
      if (mode === 'bb2') config.now = Date.parse(data.history.at(-1).date) + 3600000;
      if (mode === 'free') delete data.profile;
      if (mode === 'fourday') data.profileLabel = 'No idea';
      const { page, context } = await server.device(config, { data, owner: data.bb2?.opening?.ownerId });
      if (mode === 'bb2') {
        await page.waitForFunction(() => !!bvomBb2PreviewModule && bvomBb2Selected());
        await page.locator('#workout [data-bb2-next-workout]').waitFor({ state: 'visible' });
      } else {
        assert.equal(await page.evaluate(() => state.programMode), mode);
      }
      if (mode === 'lprpt') {
        await page.locator('#work-Squat .set').first().click();
        await P.rep(page, 5);
        assert.equal(await page.evaluate(() => bvomStateWorkoutActive(state)), true);
      }
      const before = await snapshot(page);
      await tab(page, 'calculator');
      assert.equal(await page.locator('#calculatorTitle').textContent(), 'Strength Calculator');
      assert.deepEqual(await page.locator('#calculator dt').allTextContents(), labels.en);
      assert.equal(await page.locator('#calculator input:visible').count(), 1);
      if (mode !== 'bb2') assert.equal(await selectedProfile(page), ['free', 'fourday'].includes(mode) ? 'unsure' : 'male');
      await input(page).fill('100');
      await profile(page, 'female').click();
      await tab(page, 'workout');
      assert.equal(await page.locator('#calculator').isVisible(), false);
      await tab(page, 'calculator');
      assert.equal(await input(page).inputValue(), '100');
      assert.equal(await selectedProfile(page), 'female');
      await profile(page, 'custom').click();
      await ratioFields(page).first().fill('65.25');
      assert.deepEqual(await snapshot(page), before, mode + ' state and persistence');
      await context.close();
    }
    console.log('PASS six programme entry points and full state isolation, including an in-progress workout');

    const config = { name: 'calculator-mobile', mode: 'free', width: 390 };
    const { page, context } = await server.device(config, { workers: 'allow' });
    await page.waitForFunction(() => !!navigator.serviceWorker.controller);
    await context.setOffline(true);
    await page.reload();
    await P.ready(page);
    await tab(page, 'calculator');
    await input(page).fill('100');
    assert.deepEqual(await results(page), ['100 kg', '75 kg', '75 kg', '125 kg', '50 kg']);
    await profile(page, 'custom').click();
    await ratioFields(page).nth(0).fill('72.75');
    await ratioFields(page).nth(1).fill('82.5');
    assert.deepEqual(await results(page), ['100 kg', '72.5 kg', '82.5 kg', '125 kg', '50 kg']);
    await page.reload();
    await P.ready(page);
    await tab(page, 'calculator');
    assert.equal(await input(page).inputValue(), '');
    await profile(page, 'custom').click();
    assert.deepEqual(await ratioValues(page), ['72.75', '82.5', '125', '50']);
    await input(page).fill('100');
    await page.locator('#calculatorReset').click();
    assert.deepEqual(await ratioValues(page), ratioDefaults);
    assert.deepEqual(await results(page), ['100 kg', '75 kg', '75 kg', '125 kg', '50 kg']);
    await page.reload();
    await P.ready(page);
    await tab(page, 'calculator');
    await profile(page, 'custom').click();
    assert.deepEqual(await ratioValues(page), ratioDefaults);
    for (const lang of ['en', 'ja']) {
      await page.evaluate(lang => changeLanguage(lang), lang);
      for (const theme of ['classic', 'bee', 'cherry', 'coastal']) {
        await page.evaluate(theme => bvomSetTheme(theme), theme);
        for (const width of [320, 360, 390, 430]) {
          await page.setViewportSize({ width, height: 844 });
          assert.equal(await page.locator('html').getAttribute('lang'), lang);
          assert.equal(await page.locator('html').getAttribute('data-bvom-theme'), theme);
          assert.deepEqual(await page.locator('#calculator dt').allTextContents(), labels[lang]);
          const buttons = page.locator('#calculator [data-calculator-profile]');
          assert.deepEqual((await buttons.allTextContents()).map(label => label.trim()), profileLabels[lang]);
          await profile(page, 'unsure').tap();
          await profile(page, 'custom').press('Space');
          assert.equal(await selectedProfile(page), 'custom');
          const [male, female, unsure, custom] = await buttons.evaluateAll(choices => choices.map(button => {
            const { x, y, width, height } = button.getBoundingClientRect();
            return {
              x, y, width, height, background: getComputedStyle(button).backgroundColor,
              active: button.classList.contains('on'), scrollWidth: button.scrollWidth, clientWidth: button.clientWidth
            };
          }));
          assert.equal(male.y, female.y);
          assert.equal(unsure.y, custom.y);
          assert.ok(male.x < female.x && unsure.y >= female.y + female.height);
          assert.equal(unsure.x, male.x);
          assert.equal(custom.x, female.x);
          assert.deepEqual([male.active, female.active, unsure.active, custom.active], [false, false, false, true]);
          assert.equal(male.background, female.background);
          assert.notEqual(custom.background, male.background);
          assert.ok([male, female, unsure, custom].every(button => button.height >= 44 && button.width >= 44 &&
            button.scrollWidth <= button.clientWidth));
          assert.equal(await page.locator('#calculatorReset').textContent(), lang === 'ja' ? '比率をリセット' : 'Reset Ratios');
          assert.equal(await ratioFields(page).first().getAttribute('aria-label'), lang === 'ja' ? 'ベンチプレスの比率（%）' : 'Bench Press ratio (%)');
          assert.equal(await page.locator('#calculator [data-calculator-ratio]:visible').count(), 4);
          assert.ok((await ratioFields(page).evaluateAll(fields=>fields.map(field=>field.getBoundingClientRect().height))).every(height=>height>=44));
          assert.deepEqual(await page.locator('.tab').evaluateAll(tabs => tabs.map(tab => {
            const rect = tab.getBoundingClientRect();
            return rect.width >= 44 && rect.height >= 44 && rect.left >= 0 && rect.right <= innerWidth && tab.scrollWidth <= tab.clientWidth;
          })), Array(6).fill(true), `${width}px ${theme} ${lang} nav`);
          assert.equal(await page.evaluate(() => document.documentElement.scrollWidth <= innerWidth), true);
        }
      }
      await input(page).fill('-1');
      assert.equal(await page.locator('#calculatorError').textContent(),
        lang === 'ja' ? '0より大きい有効な重量を入力してください。' : 'Enter a valid weight greater than zero.');
    }
    await tab(page, 'settings');
    await page.locator('#settings').evaluate(panel => {
      const touch = clientX => new Touch({ identifier: 1, target: panel, clientX, clientY: 200 });
      panel.dispatchEvent(new TouchEvent('touchstart', { bubbles: true, touches: [touch(260)] }));
      panel.dispatchEvent(new TouchEvent('touchend', { bubbles: true, changedTouches: [touch(100)] }));
    });
    assert.equal(await page.locator('.tab[aria-current="true"]').getAttribute('data-tab'), 'calculator');
    assert.equal(await page.locator('#calculator').isVisible(), true);
    console.log('PASS offline custom-ratio persistence and reset, swipe, and 32 mobile viewport/theme/locale combinations');
    console.log('PASS', assertions, 'calculator assertions');
  } finally {
    await server.close();
  }
})().catch(error => { console.error(error); process.exitCode = 1; });
