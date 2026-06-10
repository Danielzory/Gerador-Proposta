import React, { useState } from 'react';
import PropostaForm from './components/PropostaForm';
import DownloadButton from './components/DownloadButton';
import PropostaPreview from './components/PropostaPreview';
import PropostaDocumento from './pdf/PropostaDocumento';
import { useDividasProcessadas } from './hooks/useDividasProcessadas';
import styles from './PropostaGerador.module.css';

export default function PropostaGerador() {
  const [formData, setFormData] = useState({
    nome: '',
    cpf: '',
    rawDividas: '',
    oferta: ''
  });

  const dividasProcessadas = useDividasProcessadas(formData.rawDividas);
  const documentoPreview = <PropostaDocumento dados={formData} dividas={dividasProcessadas} />;

  return (
    <div className={styles.container}>
      <PropostaForm 
        formData={formData} 
        onFormChange={setFormData}
      />

      <div className={styles.actions}>
        <DownloadButton 
          document={documentoPreview}
          fileName={`proposta_${formData.nome || 'cliente'}.pdf`}
        />
      </div>

      <PropostaPreview 
        document={documentoPreview}
      />
    </div>
  );
}