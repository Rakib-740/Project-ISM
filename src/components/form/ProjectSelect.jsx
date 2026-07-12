import React from 'react';
import Select from '../common/Select';

/**
 * Dropdown for selecting the investment project.
 * @param {{ projects: Array, selectedId: string, onChange: Function, isLoading: boolean }} props
 */
function ProjectSelect({ projects = [], selectedId, onChange, isLoading }) {
  const options = projects.map((p) => ({ value: p.id, label: p.name }));

  return (
    <Select
      id="project-select"
      label="প্রকল্প নির্বাচন করুন"
      placeholder={isLoading ? 'লোড হচ্ছে...' : 'প্রকল্প বেছে নিন'}
      options={options}
      value={selectedId}
      onChange={(e) => onChange(e.target.value)}
      disabled={isLoading}
    />
  );
}

export default ProjectSelect;
