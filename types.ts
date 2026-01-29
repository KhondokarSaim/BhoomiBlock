
export interface LandRecord {
  id: string;
  mouza: string;
  khatian: string;
  dagNumber: string;
  ownerNid: string;
  ownerName: string;
  ipfsHash: string;
  timestamp: number;
  isTransferred: boolean;
  transactionId?: string;
}

export interface GasMetric {
  operation: string;
  gasUnits: number;
  costEth: string;
}

export interface AIAnalysisResult {
  isAuthentic: boolean;
  score: number;
  observations: string[];
}
