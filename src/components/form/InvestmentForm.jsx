import React from 'react';
import Input from '../common/Input';

/**
 * Investment amount and date entry form section.
 * @param {{ investment: Object, onChange: Function }} props
 */
function InvestmentForm({ investment = {}, onChange }) {
  const handle = (field) => (e) => onChange({ ...investment, [field]: e.target.value });

  return (
    <div className="grid grid-cols-1 sm:grid-cols-2 gap-4">
      <Input
        id="investment-amount"
        label="বিনিয়োগের পরিমাণ (টাকা)"
        type="number"
        placeholder="যেমন: 500000"
        value={investment.amount || ''}
        onChange={handle('amount')}
      />
      <Input
        id="investment-start-date"
        label="শুরুর তারিখ"
        type="date"
        value={investment.startDate || ''}
        onChange={handle('startDate')}
      />
      <Input
        id="investment-deed-number"
        label="দলিল নম্বর"
        placeholder="যেমন: ISM-2024-001"
        value={investment.deedNumber || ''}
        onChange={handle('deedNumber')}
        helperText="স্বয়ংক্রিয়ভাবে তৈরি হবে"
      />
      <Input
        id="investment-deed-date"
        label="দলিলের তারিখ"
        type="date"
        value={investment.deedDate || ''}
        onChange={handle('deedDate')}
      />
    </div>
  );
}

export default InvestmentForm;
