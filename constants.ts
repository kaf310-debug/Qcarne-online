// 📂 qcarne-online-FIREBASE/src/services/seedData.ts
// Dados iniciais para popular o Firestore no primeiro uso do app

import { Category, Product, Customer, Vendor } from '../types';

export const CATEGORIES: Category[] = [
  { id: 'c1', name: 'LINGUIÇAS' },
  { id: 'c2', name: 'DIA A DIA' },
  { id: 'c3', name: 'MEU TEMPERO' },
  { id: 'c4', name: 'PARRILLA' },
  { id: 'c5', name: 'PARRILLA PREMIUM' },
  { id: 'c6', name: 'ALMOÇO DE DOMINGO' },
];

export const PRODUCTS: Product[] = [
  // LINGUIÇAS
  { id: 'p1', name: 'LING. PURA', categoryId: 'c1', price: 25.9 },
  { id: 'p2', name: 'LING. TOSCANA PERNIL', categoryId: 'c1', price: 22.5 },
  { id: 'p3', name: 'LING. CALABRESA APIMENTADA', categoryId: 'c1', price: 26.9 },
  { id: 'p4', name: 'LING. TOSCANA APIMENTADA', categoryId: 'c1', price: 23.5 },
  { id: 'p5', name: 'LING. FRANGO', categoryId: 'c1', price: 21.9 },
  { id: 'p6', name: 'LING. GODOY BOVINA', categoryId: 'c1', price: 29.9 },
  { id: 'p7', name: 'LING. TOSCANA COM ALHO', categoryId: 'c1', price: 24.9 },
  { id: 'p8', name: 'LING. TOSCANA COM QUEIJO', categoryId: 'c1', price: 27.9 },
  { id: 'p9', name: 'LING. MINEIRINHA', categoryId: 'c1', price: 26.5 },
  { id: 'p10', name: 'LING. SWEETS N SIZZLE', categoryId: 'c1', price: 28.9 },
  // DIA A DIA
  { id: 'p11', name: 'STROGONOFF FRANGO', categoryId: 'c2', price: 32.0 },
  { id: 'p12', name: 'STROGONOFF BOVINO', categoryId: 'c2', price: 45.0 },
  { id: 'p13', name: 'STEAK FRANGO', categoryId: 'c2', price: 28.0 },
  { id: 'p14', name: 'MEDALHÃO FRANGO', categoryId: 'c2', price: 35.0 },
  { id: 'p15', name: 'STEAK VIRGINIA', categoryId: 'c2', price: 30.0 },
  { id: 'p16', name: 'TORRESMINHO', categoryId: 'c2', price: 40.0 },
  { id: 'p17', name: 'TORRESMO DE ROLO', categoryId: 'c2', price: 55.0 },
  { id: 'p18', name: 'BIFE À ROLÊ', categoryId: 'c2', price: 42.0 },
  { id: 'p19', name: 'STEAK CONTRA FILÉ', categoryId: 'c2', price: 58.0 },
  { id: 'p20', name: 'STEAK NOBRE', categoryId: 'c2', price: 65.0 },
  { id: 'p21', name: 'COSTELINHA NOBRE', categoryId: 'c2', price: 48.0 },
  { id: 'p22', name: 'CARNE DE VÓ', categoryId: 'c2', price: 39.0 },
  { id: 'p23', name: 'MEDALHÃO BOVINO', categoryId: 'c2', price: 68.0 },
  { id: 'p24', name: 'STEAK SUÍNO', categoryId: 'c2', price: 34.0 },
  { id: 'p25', name: 'MEDALHÃO SUÍNO', categoryId: 'c2', price: 40.0 },
  { id: 'p26', name: 'KIT FEIJOADA', categoryId: 'c2', price: 60.0 },
  { id: 'p27', name: 'DRUMET', categoryId: 'c2', price: 25.0 },
  { id: 'p28', name: 'TULIPINHA', categoryId: 'c2', price: 27.0 },
  { id: 'p29', name: 'FRANGO A PASSARINHO', categoryId: 'c2', price: 26.0 },
  // MEU TEMPERO
  { id: 'p30', name: 'PICANHA', categoryId: 'c3', price: 89.9 },
  { id: 'p31', name: 'TOMAHAWK SUÍNO', categoryId: 'c3', price: 55.0 },
  { id: 'p32', name: 'MIGNON SUÍNO', categoryId: 'c3', price: 49.0 },
  { id: 'p33', name: 'CONTRA TIRA', categoryId: 'c3', price: 75.0 },
  { id: 'p34', name: 'BEEF ANCHO', categoryId: 'c3', price: 85.0 },
  { id: 'p35', name: 'COSTELA NOBRE SUÍNA', categoryId: 'c3', price: 52.0 },
  { id: 'p36', name: 'CHORIZO', categoryId: 'c3', price: 78.0 },
  { id: 'p37', name: 'BOMBOM DA PALETA', categoryId: 'c3', price: 65.0 },
  { id: 'p38', name: 'STEAK FRALDINHA', categoryId: 'c3', price: 72.0 },
  { id: 'p39', name: 'PANCETA NOBRE', categoryId: 'c3', price: 45.0 },
  { id: 'p40', name: 'COPA LOMBO', categoryId: 'c3', price: 43.0 },
  { id: 'p41', name: 'MAÇA DO PEITO', categoryId: 'c3', price: 55.0 },
  { id: 'p42', name: 'PICANHA SUÍNA', categoryId: 'c3', price: 48.0 },
  { id: 'p43', name: 'BOMBOM DE SUÍNO', categoryId: 'c3', price: 46.0 },
  { id: 'p44', name: 'CORAÇÃO DE ALCATRA SUÍNA', categoryId: 'c3', price: 50.0 },
  { id: 'p45', name: 'FLAT IRON', categoryId: 'c3', price: 82.0 },
  { id: 'p46', name: 'SUAN NOBRE', categoryId: 'c3', price: 38.0 },
  { id: 'p47', name: 'FALCINHA NOBRE', categoryId: 'c3', price: 41.0 },
  { id: 'p48', name: 'JOELHO DE PORCO', categoryId: 'c3', price: 44.0 },
  { id: 'p49', name: 'BOMBOM DE ALCATRA', categoryId: 'c3', price: 79.0 },
  { id: 'p50', name: 'BABY BEEF', categoryId: 'c3', price: 95.0 },
  { id: 'p51', name: 'MUSCULO RUSTIQUE', categoryId: 'c3', price: 40.0 },
  { id: 'p52', name: 'TORTUGUITA', categoryId: 'c3', price: 60.0 },
  { id: 'p53', name: 'COPA RECHEADO', categoryId: 'c3', price: 55.0 },
  { id: 'p54', name: 'PICANHA FATIADA', categoryId: 'c3', price: 92.0 },
  { id: 'p55', name: 'CORAÇÃO DE ALCATRA', categoryId: 'c3', price: 85.0 },
  // PARRILLA
  { id: 'p56', name: 'ESPETO CAFITA', categoryId: 'c4', price: 12.0 },
  { id: 'p57', name: 'ESPETO BOVINO', categoryId: 'c4', price: 15.0 },
  { id: 'p58', name: 'ESPETO SUÍNO', categoryId: 'c4', price: 10.0 },
  { id: 'p59', name: 'ESPETO FRANGO', categoryId: 'c4', price: 9.0 },
  { id: 'p60', name: 'ESPETO MISTO', categoryId: 'c4', price: 13.0 },
  { id: 'p61', name: 'ESPETO PURINHA', categoryId: 'c4', price: 11.0 },
  { id: 'p62', name: 'ESPETO CONTRA FILÉ', categoryId: 'c4', price: 18.0 },
  { id: 'p63', name: 'ESPETO COSTELINHA SUÍNA', categoryId: 'c4', price: 14.0 },
  { id: 'p64', name: 'ESPETO PANCETA', categoryId: 'c4', price: 12.0 },
  { id: 'p65', name: 'ESPETO CORAÇÃO', categoryId: 'c4', price: 8.0 },
  // PARRILLA PREMIUM
  { id: 'p66', name: 'ESPETO GREGO', categoryId: 'c5', price: 16.0 },
  { id: 'p67', name: 'ESPETO CALIFÓRNIA', categoryId: 'c5', price: 17.0 },
  { id: 'p68', name: 'ESPETO ROMEU E JULIETA', categoryId: 'c5', price: 15.0 },
  { id: 'p69', name: 'ESPETO BELA E A FERA', categoryId: 'c5', price: 18.0 },
  // ALMOÇO DE DOMINGO
  { id: 'p70', name: 'FRANGO RECHEADO CALABRESA E BACON', categoryId: 'c6', price: 45.0 },
  { id: 'p71', name: 'FRANGO RECHEADO PRESUNTO E QUEIJO', categoryId: 'c6', price: 47.0 },
  { id: 'p72', name: 'MAMINHA PRIME NOBRE', categoryId: 'c6', price: 78.0 },
  { id: 'p73', name: 'LOMBO MAISON RECHEADO', categoryId: 'c6', price: 65.0 },
  { id: 'p74', name: 'PICANHA NO AVESSO', categoryId: 'c6', price: 99.0 },
];

export const CUSTOMERS: Customer[] = [
  { id: 'cli1', name: 'Mercado São João', city: 'Sorocaba', phone: '(15) 3333-4444', address: 'Av. Central, 1000' },
  { id: 'cli2', name: 'Empório da Carne', city: 'Votorantim', phone: '(15) 99999-8888', address: 'Rua das Flores, 200' },
];

export const VENDORS: Vendor[] = [
  { id: 'v1', name: 'Genilson', phone: '(11) 99999-9999', address: 'Rua A, 100 - Centro', login: 'genilson' },
  { id: 'v2', name: 'Andre', phone: '(11) 98888-8888', address: 'Rua B, 200 - Jardim', login: 'andre' },
];

// 🔐 Usuários padrão (para o seed criar no Auth)
export const DEFAULT_USERS = [
  { email: 'central@qcarne.com', password: '123456', role: 'CENTRAL' },
  { email: 'producao@qcarne.com', password: '123456', role: 'PRODUCAO' },
  { email: 'expedicao@qcarne.com', password: '123456', role: 'EXPEDICAO' },
  { email: 'genilson@qcarne.com', password: '123456', role: 'VENDEDOR' },
  { email: 'andre@qcarne.com', password: '123456', role: 'VENDEDOR' },
];
