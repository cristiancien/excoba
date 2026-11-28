'use strict';
// Constructores concisos para reactivos 100% artesanales del temario EXCOBA (tipos 4, 5, 6, 7 y 12).
// Ningún bucle ni plantilla mecánica: cada reactivo se escribe a mano como objeto único.

const {
  mkTipo4, mkTipo5, mkTipo6, mkTipo7, mkTipo12, deterministicHash, cleanText,
} = require('../demoexcoba-distractors.cjs');
const { cleanMathAnswerAndUnit } = require('../demoexcoba-source-cleaner.cjs');

// Factories diferidas (devuelven función (meta, seed) => reactivo completo)
function q4(question, correct, distractors, explanation = '', extra = {}) {
  return (meta, seed) => mkTipo4(
    { ...meta, question, explanation, ...extra },
    correct,
    distractors,
    seed || deterministicHash(question)
  );
}

function q5(question, categories, statements, explanation = '', extra = {}) {
  return (meta, seed) => mkTipo5(
    { ...meta, question, explanation, ...extra },
    categories,
    statements,
    seed || deterministicHash(question)
  );
}

function q6(question, orderedSteps, explanation = '', extra = {}) {
  return (meta, seed) => mkTipo6(
    { ...meta, question, explanation, ...extra },
    orderedSteps,
    seed || deterministicHash(question)
  );
}

function q12(question, rows, explanation = '', extra = {}) {
  return (meta, seed) => mkTipo12(
    { ...meta, question, explanation, ...extra },
    rows,
    seed || deterministicHash(question)
  );
}

function q7(question, expectedText, numericValue = null, explanation = '', extra = {}) {
  return (meta) => {
    const cleaned = cleanMathAnswerAndUnit(String(expectedText), extra.unit || '');
    const tol = extra.tolerance ?? (numericValue !== null && !Number.isInteger(numericValue) ? 0.05 : 0.01);
    return mkTipo7(
      { ...meta, question, explanation, ...extra, unit: cleaned.unit },
      cleaned.expectedText,
      numericValue,
      tol,
      cleaned.unit
    );
  };
}

module.exports = { q4, q5, q6, q7, q12, cleanText };
