import React from 'react';
import Button from '../common/Button';

/**
 * Primary CTA button for generating a deed.
 * @param {{ onClick: Function, isLoading?: boolean, disabled?: boolean }} props
 */
function GenerateButton({ onClick, isLoading = false, disabled = false }) {
  return (
    <div className="flex justify-end pt-4">
      <Button
        id="generate-deed-btn"
        variant="primary"
        size="lg"
        onClick={onClick}
        isLoading={isLoading}
        disabled={disabled}
      >
        {isLoading ? 'তৈরি হচ্ছে...' : '📄 দলিল তৈরি করুন'}
      </Button>
    </div>
  );
}

export default GenerateButton;
