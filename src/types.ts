export type ActiveTab = 'pillar1' | 'pillar2' | 'pillar3' | 'chat' | 'audit';

export interface GematriaToken {
  char: string;
  value: number;
  bucket: number;
  position: number;
}

export interface ProjectionResult {
  text: string;
  tokens: GematriaToken[];
  buckets: number[];
  attentionScores: number[][];
  collisionSummary: {
    totalBuckets: number;
    seqLen: number;
    uniqueBuckets: number;
    collisions: number;
    bucketCounts: Record<number, number>;
  };
  gematriaValues: number[];
}

export interface VerificationResult {
  text: string;
  isValid: boolean;
  structurallyValid: boolean;
  forwardDeterminism: {
    deterministic: boolean;
    bucketsMatch: boolean;
    attentionMatch: boolean;
  };
  inversePreimage: {
    feasible: boolean;
    sampleCount: number;
    samples: { bucket: number; sampleTexts: string[] }[];
  };
  factualVerification: {
    oracleResults: Record<string, { status: string; result?: any; constants?: any[]; results?: any[] }>;
    allPass: boolean;
  };
  combinedValidity: {
    structural: boolean;
    factual: boolean;
    overall: boolean;
  };
  timestamp: number;
}

export type CircuitBreakerState = 'CLOSED' | 'OPEN' | 'HALF_OPEN';

export interface CircuitBreakerStatus {
  state: CircuitBreakerState;
  failureCount: number;
  successCount: number;
  timeInState: number;
  autoTimeoutPending: boolean;
  canExecute: boolean;
}

export interface PatchRecord {
  patchId: string;
  component: string;
  rootCauseType: string;
  oldString: string;
  newString: string;
  validationStatus: 'pending' | 'passed' | 'rejected';
  timestamp: number;
}

export interface TestResultItem {
  index: number;
  test: string;
  passed: boolean;
  output: string;
  latencyMs: number;
}

export interface TestSuiteResult {
  total: number;
  passed: number;
  failed: number;
  errors: number;
  passRate: number;
  individualResults: TestResultItem[];
}

export interface SwarmNodeInfo {
  nodeId: string;
  nodeIndex: number;
  verificationStrength: number;
  causalHistoryDepth: number;
  uptimeScore: number;
  beliefState: Record<string, boolean> | null;
  roundParticipations: number;
  consensusWeight: number;
}

export interface ConsensusRoundRecord {
  round: number;
  timestamp: number;
  nodeCount: number;
  broadcasts: number;
  votesCast: number;
  yesWeight: number;
  totalWeight: number;
  quorumMet: boolean;
  convergenceAchieved: boolean;
  timeMs: number;
}

export interface SwarmMetrics {
  nodeCount: number;
  averageVerificationStrength: number;
  averageCausalHistoryDepth: number;
  averageUptimeScore: number;
  averageParticipations: number;
  weightGiniIndex: number;
  currentRound: number;
  convergenceAchieved: boolean;
  convergenceRound: number | null;
  globalBelief: Record<string, boolean> | null;
}

export interface ChatMessage {
  id: string;
  role: 'user' | 'assistant' | 'system';
  content: string;
  timestamp: number;
}
