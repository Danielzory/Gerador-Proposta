import React from 'react';
import { PDFViewer } from '@react-pdf/renderer';
import styles from './PropostaPreview.module.css';

export default function PropostaPreview({ document }) {
  return (
    <div className={styles.previewContainer}>
      <h2>Visualização Prévia</h2>
      <PDFViewer className={styles.viewer}>
        {document}
      </PDFViewer>
    </div>
  );
}
