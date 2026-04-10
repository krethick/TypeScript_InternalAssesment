import {
    SlotMeta,
    BasicSlot,
    FastChargingSlot
  } from './ChargingModule';
  

  const slots: BasicSlot[] = [];
  const basic: string[] = [];
  
  function addSlot(slot: BasicSlot): void {
    slots.push(slot);
  
    const [date] = slot.chargingType;
    basic.push(date, slot.getCharge());
  }
  
  function CalTotalSlot(totals: BasicSlot[]): number {
    return totals.reduce((total, slot) => total + slot.counting, 0);
  }
  
  const e1 = new BasicSlot(
    92,
    '1234',
    ['2026-04-10', 'Chennai'],
    100
  );

  const e2 = new BasicSlot(
    9244,
    '12344',
    ['2026-04-10', 'Coimbatore'],
    100
  );

  const e3 = new FastChargingSlot(
    97666,
    '782234',
    ['2022-04-11','Chennai'],
    100,
    '100'
  );

  const e4 = new FastChargingSlot(
    97666,
    '782234',
    ['2022-04-11','Chennai'],
    100,
    '100'
  );
  
addSlot(e1);
addSlot(e2);
addSlot(e3);
addSlot(e4);

console.log(e1);
console.log(e2);
console.log(e3);

console.log(`${CalTotalSlot(slots)}`);