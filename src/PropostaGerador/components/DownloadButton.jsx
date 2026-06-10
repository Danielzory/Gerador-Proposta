import React from 'react';
import { PDFDownloadLink } from '@react-pdf/renderer';
import styles from './DownloadButton.module.css';

export default function DownloadButton({ document, fileName }) {
  return (
    <PDFDownloadLink 
      document={document} 
      fileName={fileName}
      className={styles.downloadButton}
    >
      {({ loading }) => loading ? 'Processando Documento...' : 'Baixar Proposta em PDF'}
    </PDFDownloadLink>
  );
}
