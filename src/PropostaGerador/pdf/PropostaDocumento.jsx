import React from 'react';
import { 
  Document, 
  Page, 
  Text, 
  View, 
  Image
} from '@react-pdf/renderer';
import logoImg from '../../assets/imagens/logo.png';
import solImg from '../../assets/imagens/sol.png';
import { pdfStyles } from './pdfStyles';

export default function PropostaDocumento({ dados, dividas }) {
  return (
    <Document>
      <Page size="A4" style={pdfStyles.page}>
        {/* Cabeçalho */}
        <View style={pdfStyles.header}>
          <Image src={logoImg} style={pdfStyles.logo} />
          <Text style={pdfStyles.title}>
            | Sua Proposta <Text style={{ color: '#0597F2' }}>Personalizada</Text>
          </Text>
        </View>

        {/* Dados do Cliente */}
        <View style={pdfStyles.clientInfo}>
          <Text><Text style={{ fontWeight: 'bold' }}>Cliente:</Text> {dados.nome || '---'}</Text>
          <Text><Text style={{ fontWeight: 'bold' }}>CPF:</Text> {dados.cpf || '---'}</Text>
        </View>

        <Text style={pdfStyles.sectionTitle}>Relação de Débitos Objeto do Acordo</Text>

        {/* Tabela */}
        <View style={pdfStyles.table}>
          <View style={pdfStyles.tableRowHeader}>
            <View style={pdfStyles.tableColHeader}>
              <Text style={pdfStyles.tableCellHeader}>Origem da Dívida</Text>
            </View>
            <View style={pdfStyles.tableColHeader}>
              <Text style={pdfStyles.tableCellHeader}>Produto / Contrato</Text>
            </View>
            <View style={pdfStyles.tableColHeader}>
              <Text style={pdfStyles.tableCellHeader}>Valor Atual</Text>
            </View>
          </View>
          
          {/* Renderização das Linhas de Dívida */}
          {dividas.length === 0 ? (
            <View style={pdfStyles.tableRow}>
              <View style={[pdfStyles.tableCol, { width: '100%', textAlign: 'center' }]}>
                <Text style={pdfStyles.tableCell}>Aguardando preenchimento dos dados das dívidas...</Text>
              </View>
            </View>
          ) : (
            dividas.map((divida, index) => (
              <View style={pdfStyles.tableRow} key={index}>
                <View style={pdfStyles.tableCol}>
                  <Text style={pdfStyles.tableCell}>{divida.origem || '---'}</Text>
                </View>
                <View style={pdfStyles.tableCol}>
                  <Text style={pdfStyles.tableCell}>{divida.produto || '---'}</Text>
                </View>
                <View style={pdfStyles.tableCol}>
                  <Text style={pdfStyles.tableCell}>{divida.valorAtual || '---'}</Text>
                </View>
              </View>
            ))
          )}
        </View>

        {/* Valor da Oferta em Destaque */}
        <View style={pdfStyles.ofertaContainer}>
          <Image src={solImg} style={pdfStyles.ofertaImg} />
          <View style={pdfStyles.ofertaTextContainer}>
            <Text style={pdfStyles.ofertaLabel}>Ajudamos nos desafios, e bancamos os sonhos!</Text>
            <Text style={pdfStyles.ofertaValor}>{dados.oferta || 'R$ 0,00'}</Text>
          </View>
        </View>

        <View style={pdfStyles.footer}>
          <Text>Esta proposta é válida por tempo limitado. Condições sujeitas a alteração.</Text>
        </View>
      </Page>
    </Document>
  );
}
