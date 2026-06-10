import { useMemo } from 'react';

export function useDividasProcessadas(rawDividas) {
  return useMemo(() => {
    if (!rawDividas.trim()) return [];

    const linhas = rawDividas.split('\n');

    return linhas
      .map(linha => {
        if (!linha.trim()) return null;

        let colunas = linha.split('\t');
        if (colunas.length < 2) colunas = linha.split(';');
        if (colunas.length < 2) colunas = linha.split(',');

        return {
          origem: colunas[0]?.trim() || '',
          produto: colunas[1]?.trim() || '',
          valorAtual: colunas[2]?.trim() || ''
        };
      })
      .filter(item => item !== null);
  }, [rawDividas]);
}
