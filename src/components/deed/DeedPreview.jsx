import React from 'react';
import PageOne from './PageOne';
import PageTwo from './PageTwo';
import PrintLayout from './PrintLayout';

function DeedPreview() {
  return (
    <React.Fragment>
      <PrintLayout>
        <PageOne />
        <PageTwo />
      </PrintLayout>
    </React.Fragment>
  );
}

export default DeedPreview;
