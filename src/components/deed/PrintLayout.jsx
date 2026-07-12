import React from 'react';

function PrintLayout({ children }) {
  return (
    <section
      className="print-layout notranslate"
      lang="bn"
      translate="no"
    >
      {children}
    </section>
  );
}

export default PrintLayout;
