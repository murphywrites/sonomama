-- Allow checkout intakes for The Strong and Fueled Method (a one-time purchase).
ALTER TABLE program_checkout_intakes
  DROP CONSTRAINT IF EXISTS program_checkout_intakes_program_id_check;

ALTER TABLE program_checkout_intakes
  ADD CONSTRAINT program_checkout_intakes_program_id_check
  CHECK (program_id IN (
    'pregnancy-synced',
    'postpartum',
    'moms-any-phase',
    'pregnancy-prep',
    'one-on-one',
    'fall-challenge',
    'strong-fueled'
  ));
