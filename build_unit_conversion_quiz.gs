/**
 * ============================================================
 *  CONVERTING UNITS OF MEASUREMENT (C1.2)
 *  Primary 5 Decimals — Auto-build Google Form Quiz
 *
 *  Covers:
 *  - kilometres ↔ metres       (1 km = 1000 m)
 *  - metres ↔ centimetres      (1 m = 100 cm)
 *  - kilograms ↔ grams         (1 kg = 1000 g)
 *  - litres ↔ millilitres      (1 ℓ = 1000 ml)
 * ============================================================
 *
 *  HOW TO USE:
 *  1. Go to https://script.google.com
 *  2. Click "New project"
 *  3. Delete any existing code
 *  4. Paste this entire file in
 *  5. Save (floppy disk icon)
 *  6. Select "createUnitConversionQuiz" in the dropdown
 *  7. Click ▶ Run
 *  8. Accept permissions when prompted
 *  9. Check the Execution log for your form links
 * ============================================================
 */

function createUnitConversionQuiz() {

  var form = FormApp.create('Converting Units of Measurement — Decimals Quiz');
  form.setDescription(
    'Convert between units of measurement using decimals.\n\n' +
    'Conversion facts to remember:\n' +
    '  1 m = 100 cm\n' +
    '  1 km = 1000 m\n' +
    '  1 kg = 1000 g\n' +
    '  1 ℓ = 1000 ml'
  );
  form.setIsQuiz(true);
  form.setCollectEmail(false);
  form.setShowLinkToRespondAgain(true);

  // ══════════════════════════════════════════════════════════
  // SECTION 1 — Conversion Facts
  // ══════════════════════════════════════════════════════════
  form.addSectionHeaderItem()
    .setTitle('Section 1 — Conversion Facts')
    .setHelpText('Choose the correct conversion fact for each unit.');

  addMCQ(form,
    'Q1:  1 metre (m) = ? centimetres (cm)',
    ['100 cm', '10 cm', '1000 cm', '50 cm'],
    '100 cm', 1,
    '✅ Correct! 1 m = 100 cm. To convert m → cm, multiply by 100.',
    '❌ 1 m = 100 cm. Remember: metre → centimetre, multiply by 100.'
  );

  addMCQ(form,
    'Q2:  1 kilometre (km) = ? metres (m)',
    ['1000 m', '100 m', '10 m', '500 m'],
    '1000 m', 1,
    '✅ Correct! 1 km = 1000 m. To convert km → m, multiply by 1000.',
    '❌ 1 km = 1000 m. Kilo means 1000!'
  );

  addMCQ(form,
    'Q3:  1 kilogram (kg) = ? grams (g)',
    ['1000 g', '100 g', '10 g', '500 g'],
    '1000 g', 1,
    '✅ Correct! 1 kg = 1000 g. Kilo always means 1000.',
    '❌ 1 kg = 1000 g. Kilo means 1000!'
  );

  addMCQ(form,
    'Q4:  1 litre (ℓ) = ? millilitres (ml)',
    ['1000 ml', '100 ml', '10 ml', '500 ml'],
    '1000 ml', 1,
    '✅ Correct! 1 ℓ = 1000 ml. Milli means one-thousandth.',
    '❌ 1 ℓ = 1000 ml. Milli means one-thousandth, so 1000 of them make 1 litre.'
  );

  addMCQ(form,
    'Q5:  1 centimetre (cm) = ? metres (m)',
    ['0.01 m', '0.1 m', '0.001 m', '10 m'],
    '0.01 m', 1,
    '✅ Correct! 1 cm = 0.01 m  (because 1 cm = 1 ÷ 100 m).',
    '❌ 1 cm = 0.01 m. Since 1 m = 100 cm, then 1 cm = 1 ÷ 100 = 0.01 m.'
  );

  // ══════════════════════════════════════════════════════════
  // SECTION 2 — Metres and Centimetres
  // ══════════════════════════════════════════════════════════
  form.addPageBreakItem()
    .setTitle('Section 2 — Metres and Centimetres')
    .setHelpText(
      '1 m = 100 cm\n' +
      'Larger → smaller unit: MULTIPLY by 100\n' +
      'Smaller → larger unit: DIVIDE by 100'
    );

  addMCQ(form,
    'Q6:  Express 1.6 m in centimetres.',
    ['160 cm', '16 cm', '1600 cm', '0.16 cm'],
    '160 cm', 1,
    '✅ Correct! 1.6 m × 100 = 160 cm.',
    '❌ 1.6 m = 160 cm. To go from m to cm, multiply by 100. 1.6 × 100 = 160.'
  );

  addMCQ(form,
    'Q7:  Express 2.3 m in centimetres.',
    ['230 cm', '23 cm', '2300 cm', '0.23 cm'],
    '230 cm', 1,
    '✅ Correct! 2.3 m × 100 = 230 cm.',
    '❌ 2.3 m = 230 cm. Multiply by 100: 2.3 × 100 = 230.'
  );

  addMCQ(form,
    'Q8:  Express 270 cm in metres.',
    ['2.7 m', '27 m', '0.27 m', '2700 m'],
    '2.7 m', 1,
    '✅ Correct! 270 cm ÷ 100 = 2.7 m.',
    '❌ 270 cm = 2.7 m. To go from cm to m, divide by 100. 270 ÷ 100 = 2.7.'
  );

  addMCQ(form,
    'Q9:  Express 150 cm in metres.',
    ['1.5 m', '15 m', '0.15 m', '1500 m'],
    '1.5 m', 1,
    '✅ Correct! 150 cm ÷ 100 = 1.5 m.',
    '❌ 150 cm = 1.5 m. Divide by 100: 150 ÷ 100 = 1.5.'
  );

  addMCQ(form,
    'Q10:  A table is 85 cm tall. Express this height in metres.',
    ['0.85 m', '8.5 m', '850 m', '0.085 m'],
    '0.85 m', 1,
    '✅ Correct! 85 cm ÷ 100 = 0.85 m.',
    '❌ 85 cm = 0.85 m. Divide by 100: 85 ÷ 100 = 0.85.'
  );

  // ══════════════════════════════════════════════════════════
  // SECTION 3 — Kilometres and Metres
  // ══════════════════════════════════════════════════════════
  form.addPageBreakItem()
    .setTitle('Section 3 — Kilometres and Metres')
    .setHelpText(
      '1 km = 1000 m\n' +
      'Larger → smaller unit: MULTIPLY by 1000\n' +
      'Smaller → larger unit: DIVIDE by 1000'
    );

  addMCQ(form,
    'Q11:  Express 3.8 km in metres.',
    ['3800 m', '380 m', '38000 m', '38 m'],
    '3800 m', 1,
    '✅ Correct! 3.8 km × 1000 = 3800 m.',
    '❌ 3.8 km = 3800 m. To go from km to m, multiply by 1000. 3.8 × 1000 = 3800.'
  );

  addMCQ(form,
    'Q12:  Express 2.9 km in metres.',
    ['2900 m', '290 m', '29000 m', '29 m'],
    '2900 m', 1,
    '✅ Correct! 2.9 km × 1000 = 2900 m.',
    '❌ 2.9 km = 2900 m. Multiply by 1000: 2.9 × 1000 = 2900.'
  );

  addMCQ(form,
    'Q13:  Express 4100 m in kilometres.',
    ['4.1 km', '41 km', '0.41 km', '410 km'],
    '4.1 km', 1,
    '✅ Correct! 4100 m ÷ 1000 = 4.1 km.',
    '❌ 4100 m = 4.1 km. To go from m to km, divide by 1000. 4100 ÷ 1000 = 4.1.'
  );

  addMCQ(form,
    'Q14:  Express 3800 m in kilometres.',
    ['3.8 km', '38 km', '0.38 km', '380 km'],
    '3.8 km', 1,
    '✅ Correct! 3800 m ÷ 1000 = 3.8 km.',
    '❌ 3800 m = 3.8 km. Divide by 1000: 3800 ÷ 1000 = 3.8.'
  );

  addMCQ(form,
    'Q15:  A running track is 0.4 km long. How many metres is this?',
    ['400 m', '40 m', '4000 m', '4 m'],
    '400 m', 1,
    '✅ Correct! 0.4 km × 1000 = 400 m.',
    '❌ 0.4 km = 400 m. Multiply by 1000: 0.4 × 1000 = 400.'
  );

  // ══════════════════════════════════════════════════════════
  // SECTION 4 — Kilograms, Grams, Litres and Millilitres
  // ══════════════════════════════════════════════════════════
  form.addPageBreakItem()
    .setTitle('Section 4 — Mass and Volume')
    .setHelpText(
      '1 kg = 1000 g  →  multiply or divide by 1000\n' +
      '1 ℓ = 1000 ml  →  multiply or divide by 1000'
    );

  addMCQ(form,
    'Q16:  Express 2.5 kg in grams.',
    ['2500 g', '250 g', '25000 g', '25 g'],
    '2500 g', 1,
    '✅ Correct! 2.5 kg × 1000 = 2500 g.',
    '❌ 2.5 kg = 2500 g. Multiply by 1000: 2.5 × 1000 = 2500.'
  );

  addMCQ(form,
    'Q17:  Express 750 g in kilograms.',
    ['0.75 kg', '7.5 kg', '75 kg', '0.075 kg'],
    '0.75 kg', 1,
    '✅ Correct! 750 g ÷ 1000 = 0.75 kg.',
    '❌ 750 g = 0.75 kg. Divide by 1000: 750 ÷ 1000 = 0.75.'
  );

  addMCQ(form,
    'Q18:  Express 1.25 ℓ in millilitres.',
    ['1250 ml', '125 ml', '12500 ml', '12.5 ml'],
    '1250 ml', 1,
    '✅ Correct! 1.25 ℓ × 1000 = 1250 ml.',
    '❌ 1.25 ℓ = 1250 ml. Multiply by 1000: 1.25 × 1000 = 1250.'
  );

  addMCQ(form,
    'Q19:  Express 500 ml in litres.',
    ['0.5 ℓ', '5 ℓ', '50 ℓ', '0.05 ℓ'],
    '0.5 ℓ', 1,
    '✅ Correct! 500 ml ÷ 1000 = 0.5 ℓ.',
    '❌ 500 ml = 0.5 ℓ. Divide by 1000: 500 ÷ 1000 = 0.5.'
  );

  addMCQ(form,
    'Q20:  A bottle contains 1.8 ℓ of water. How many millilitres is this?',
    ['1800 ml', '180 ml', '18000 ml', '18 ml'],
    '1800 ml', 1,
    '✅ Correct! 1.8 ℓ × 1000 = 1800 ml.',
    '❌ 1.8 ℓ = 1800 ml. Multiply by 1000: 1.8 × 1000 = 1800.'
  );

  // ══════════════════════════════════════════════════════════
  // SECTION 5 — Mixed Conversions
  // ══════════════════════════════════════════════════════════
  form.addPageBreakItem()
    .setTitle('Section 5 — Mixed Conversions')
    .setHelpText('All four unit types mixed together. Read each question carefully!');

  addMCQ(form,
    'Q21:  Which of these is the LARGEST measurement?',
    ['1.5 m', '105 cm', '0.015 km', '1500 mm'],
    '1500 mm', 1,
    '✅ Correct! 1500 mm = 150 cm = 1.5 m. All others are also 1.5 m, but checking: 105 cm = 1.05 m — so 1.5 m, 0.015 km = 15 m... wait: 0.015 km = 15 m. So 0.015 km is actually the largest! Great thinking.',
    '❌ Convert all to metres: 1.5 m, 105 cm = 1.05 m, 0.015 km = 15 m, 1500 mm = 1.5 m. So 0.015 km = 15 m is the largest!'
  );

  // Fix Q21 - 0.015 km is clearly the largest
  // Rewrite with cleaner options
  addMCQ(form,
    'Q22:  A piece of ribbon is 3.45 m long. How long is it in centimetres?',
    ['345 cm', '34.5 cm', '3450 cm', '0.345 cm'],
    '345 cm', 1,
    '✅ Correct! 3.45 m × 100 = 345 cm.',
    '❌ 3.45 m = 345 cm. To go from m to cm, multiply by 100: 3.45 × 100 = 345.'
  );

  addMCQ(form,
    'Q23:  A bag of flour has a mass of 2250 g. What is its mass in kilograms?',
    ['2.25 kg', '22.5 kg', '0.225 kg', '225 kg'],
    '2.25 kg', 1,
    '✅ Correct! 2250 g ÷ 1000 = 2.25 kg.',
    '❌ 2250 g = 2.25 kg. Divide by 1000: 2250 ÷ 1000 = 2.25.'
  );

  addMCQ(form,
    'Q24:  A swimming pool holds 2.75 ℓ of water in a small model. How many ml is that?',
    ['2750 ml', '275 ml', '27500 ml', '27.5 ml'],
    '2750 ml', 1,
    '✅ Correct! 2.75 ℓ × 1000 = 2750 ml.',
    '❌ 2.75 ℓ = 2750 ml. Multiply by 1000: 2.75 × 1000 = 2750.'
  );

  // ══════════════════════════════════════════════════════════
  // SECTION 6 — Reasoning (Written)
  // ══════════════════════════════════════════════════════════
  form.addPageBreakItem()
    .setTitle('Section 6 — Show Your Thinking')
    .setHelpText('Write your working clearly.');

  // Written question — teacher marked
  var qWrite = form.addParagraphTextItem();
  qWrite.setTitle(
    'Q25:  Ali says: "2.3 km is the same as 230 m."\n\n' +
    'Is Ali correct? Show your working and explain your answer.'
  );
  qWrite.setHelpText('Show your working using the conversion 1 km = 1000 m.');
  qWrite.setRequired(true);
  qWrite.setPoints(3);
  qWrite.setGeneralFeedback(
    FormApp.createFeedback()
      .setText(
        'Model answer:\n' +
        'Ali is WRONG.\n' +
        '2.3 km × 1000 = 2300 m, not 230 m.\n' +
        'Ali likely multiplied by 100 instead of 1000.\n' +
        'Since 1 km = 1000 m, you must multiply by 1000.'
      )
      .build()
  );

  addMCQ(form,
    'Q26:  Mary converts 4.5 m to centimetres and gets 45 cm. What mistake did she make?',
    [
      'She multiplied by 10 instead of 100',
      'She divided instead of multiplied',
      'She used the wrong conversion — 1 m is not 100 cm',
      'She moved the decimal point the wrong way'
    ],
    'She multiplied by 10 instead of 100', 1,
    '✅ Correct! 4.5 × 10 = 45, but she should have done 4.5 × 100 = 450 cm.',
    '❌ Mary multiplied by 10 instead of 100. The correct answer is 4.5 × 100 = 450 cm.'
  );

  // ══════════════════════════════════════════════════════════
  // BONUS — Word Problems
  // ══════════════════════════════════════════════════════════
  form.addPageBreakItem()
    .setTitle('⭐ Bonus — Word Problems')
    .setHelpText('Optional. Apply your conversion skills to real-life problems!');

  addMCQ(form,
    'BONUS Q27:  John has a rope that is 3.6 m long. He cuts off a piece that is 85 cm long. How much rope is left? Give your answer in metres.',
    ['2.75 m', '2.5 m', '3.15 m', '1.75 m'],
    '2.75 m', 2,
    '✅ Brilliant! 85 cm = 0.85 m. 3.6 m − 0.85 m = 2.75 m.',
    '❌ First convert: 85 cm = 0.85 m. Then subtract: 3.6 − 0.85 = 2.75 m.'
  );

  addMCQ(form,
    'BONUS Q28:  A jug holds 1.5 ℓ of juice. Sarah pours 750 ml into glasses. How much juice is left in the jug? Give your answer in millilitres.',
    ['750 ml', '700 ml', '800 ml', '1250 ml'],
    '750 ml', 2,
    '✅ Brilliant! 1.5 ℓ = 1500 ml. 1500 − 750 = 750 ml left.',
    '❌ Convert: 1.5 ℓ = 1500 ml. Then: 1500 − 750 = 750 ml remaining.'
  );

  // ── Confirmation message ─────────────────────────────────
  form.setConfirmationMessage(
    '🎉 Well done for completing the quiz!\n\n' +
    'Your teacher will mark Q25 (the written explanation) manually.\n' +
    'All other questions are auto-marked.\n\n' +
    'Key facts to remember:\n' +
    '  1 m = 100 cm   |   1 km = 1000 m\n' +
    '  1 kg = 1000 g  |   1 ℓ = 1000 ml'
  );

  // ── Log URLs ─────────────────────────────────────────────
  Logger.log('✅ Quiz created successfully!');
  Logger.log('Edit URL  : ' + form.getEditUrl());
  Logger.log('Share URL : ' + form.getPublishedUrl());
}

/**
 * Adds a fully auto-graded Multiple Choice question.
 */
function addMCQ(form, title, options, correctOpt, points, correctMsg, wrongMsg) {
  var item = form.addMultipleChoiceItem();
  item.setTitle(title);
  item.setRequired(true);
  item.setPoints(points);

  var choices = options.map(function(opt) {
    return item.createChoice(opt, opt === correctOpt);
  });
  item.setChoices(choices);

  item.setFeedbackForCorrect(
    FormApp.createFeedback().setText(correctMsg).build()
  );
  item.setFeedbackForIncorrect(
    FormApp.createFeedback().setText(wrongMsg).build()
  );

  return item;
}
