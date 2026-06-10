import React, { useState } from 'react';
import styles from './PropostaForm.module.css';
import { formatCPF, validateCPF } from '../utils/cpfUtils';

export default function PropostaForm({ formData, onFormChange }) {
  const [cpfError, setCpfError] = useState('');

  const handleChange = (e) => {
    const { name, value } = e.target;
    
    if (name === 'cpf') {
      const formattedCPF = formatCPF(value);
      onFormChange({ ...formData, [name]: formattedCPF });
      
      if (formattedCPF && formattedCPF.length === 14) {
        if (!validateCPF(formattedCPF)) {
          setCpfError('CPF inválido');
        } else {
          setCpfError('');
        }
      } else if (formattedCPF) {
        setCpfError('CPF deve conter 11 dígitos');
      } else {
        setCpfError('');
      }
    } else {
      onFormChange({ ...formData, [name]: value });
    }
  };

  return (
    <div className={styles.formContainer}>
      <h2>Gerador de Proposta Multi-Dívidas</h2>
      <p className={styles.hint}>
        Dica: Você pode copiar do Excel e colar direto no campo abaixo. O sistema identifica tabulações ou separação por ponto e vírgula (;).
      </p>
      <hr />
      
      <div className={styles.formGroup}>
        <label className={styles.label}>Nome do Cliente:</label>
        <input 
          type="text" 
          name="nome" 
          value={formData.nome} 
          onChange={handleChange} 
          className={styles.input}
        />
      </div>

      <div className={styles.formGroup}>
        <label className={styles.label}>CPF:</label>
        <input 
          type="text" 
          name="cpf" 
          value={formData.cpf} 
          onChange={handleChange} 
          placeholder="000.000.000-00"
          className={`${styles.input} ${cpfError ? styles.inputError : ''}`}
          maxLength="14"
        />
        {cpfError && <span className={styles.errorMessage}>{cpfError}</span>}
      </div>

      <div className={styles.formGroup}>
        <label className={styles.label}>Dados das Dívidas (Origem, Produto/Contrato, Valor):</label>
        <textarea 
          name="rawDividas" 
          value={formData.rawDividas} 
          onChange={handleChange} 
          rows="6"
          placeholder="Exemplo (separado por TAB ou ponto e vírgula):&#10;Banco Alfa; Contrato 123; R$ 5.000,00&#10;Financeira Beta; Empréstimo; R$ 2.350,00"
          className={styles.textarea}
        />
      </div>

      <div className={styles.formGroup}>
        <label className={styles.label}>Valor Único da Oferta:</label>
        <input 
          type="text" 
          name="oferta" 
          value={formData.oferta} 
          onChange={handleChange} 
          className={styles.input}
          placeholder="R$ 0,00"
        />
      </div>
    </div>
  );
}
