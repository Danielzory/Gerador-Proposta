import { StyleSheet } from '@react-pdf/renderer';

export const pdfStyles = StyleSheet.create({
  page: {
    padding: 40,
    fontFamily: 'Helvetica',
    fontSize: 11,
    color: '#333',
  },
  header: {
    flexDirection: 'row',
    alignItems: 'flex-end',
    justifyContent: 'center',
    marginBottom: 15,
    borderBottom: '2px solid #0056b3',
    paddingBottom: 10,
  },
  title: {
    fontSize: 28,
    fontWeight: 'bold',
    color: '#2A0859',
    textAlign: 'left',
    marginLeft: 10,
    flex: 1,
  },
  sectionTitle: {
    fontSize: 13,
    fontWeight: 'bold',
    marginTop: 20,
    marginBottom: 10,
    color: '#2A0859',
  },
  clientInfo: {
    marginBottom: 20,
    lineHeight: 1.6,
    fontSize: 12,
    color: '#2A0859',
  },
  table: {
    display: 'table',
    width: 'auto',
    borderStyle: 'solid',
    borderWidth: 1,
    borderColor: '#cccccc',
    marginBottom: 20,
  },
  tableRow: {
    flexDirection: 'row',
  },
  tableRowHeader: {
    flexDirection: 'row',
    backgroundColor: '#f2f5f8',
  },
  tableColHeader: {
    width: '33.33%',
    borderStyle: 'solid',
    borderWidth: 1,
    borderColor: '#cccccc',
    padding: 8,
  },
  tableCol: {
    width: '33.33%',
    borderStyle: 'solid',
    borderWidth: 1,
    borderColor: '#cccccc',
    padding: 8,
  },
  tableCellHeader: {
    fontWeight: 'bold',
    fontSize: 10,
    color: '#2A0859',
  },
  tableCell: {
    fontSize: 10,
  },
  ofertaContainer: {
    flexDirection: 'row',
    alignItems: 'center',
    marginTop: 25,
    padding: 15,
    backgroundColor: '#eaf6ed',
    borderRadius: 4,
    borderLeft: '5px solid #13DCF2',
    textAlign: 'left',
  },
  ofertaTextContainer: {
    flex: 1,
  },
  ofertaLabel: {
    fontSize: 18,
    color: '#2A0859',
    fontWeight: 'bold',
    marginBottom: 5,
  },
  ofertaValor: {
    fontSize: 35,
    fontWeight: 'bold',
    color: '#1187c6',
  },
  footer: {
    position: 'absolute',
    bottom: 30,
    left: 40,
    right: 40,
    textAlign: 'center',
    fontSize: 9,
    color: '#888888',
    borderTop: '1px solid #e5e5e5',
    paddingTop: 10,
  },
  logo: {
    width: 110,
    height: 60,
    marginRight: 5,
  },
  ofertaImg: {
    width: 110,
    height: 110,
    marginRight: 5,
  }
});
