
import { LandRecord } from '../types.ts';

const mouzas = ['Mirpur', 'Gulshan', 'Badda', 'Uttara', 'Dhanmondi', 'Savar', 'Tejgaon', 'Banani', 'Motijheel', 'Khilgaon'];
const names = ['Karim Ahmed', 'Rahim Uddin', 'Abdur Rahman', 'Fatema Begum', 'Nasrin Sultana', 'Jashim Uddin', 'Sultana Razia', 'Mohammad Ali', 'Habibur Rahman', 'Lutfur Nahar'];

export const generateMockRecords = (count: number): LandRecord[] => {
  return Array.from({ length: count }, (_, i) => {
    const isTransferred = i < 50;
    return {
      id: `LAND-${1000 + i}`,
      mouza: mouzas[Math.floor(Math.random() * mouzas.length)],
      khatian: `${500 + Math.floor(Math.random() * 5000)}`,
      dagNumber: `${100 + Math.floor(Math.random() * 9000)}`,
      ownerNid: `${1990000000000 + Math.floor(Math.random() * 9999999)}`,
      ownerName: names[Math.floor(Math.random() * names.length)],
      ipfsHash: `QmXoypizjW3Wkn2YaGomMkWX29pW1SzkWKSB9lDLDW${i}v9`,
      timestamp: Date.now() - Math.floor(Math.random() * 10000000000),
      isTransferred,
      transactionId: isTransferred ? `0x${Math.random().toString(16).slice(2, 10)}${Math.random().toString(16).slice(2, 10)}...` : undefined,
    };
  });
};
