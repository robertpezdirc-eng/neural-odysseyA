export interface MindMapData {
  centralTopic: string;
  mainBranches: {
    topic: string;
    subTopics: string[];
  }[];
}

export interface Strategy {
  name: string;
  steps: string[];
  pros: string[];
  cons: string[];
  successProbability: number;
}

export interface StrategicPlan {
  strategies: Strategy[];
}

export interface HyperDecisionNode {
  name:string;
  energyImpact: number;
  healthImpact: number;
  productivityImpact: number;
  socialImpact: number;
  children?: HyperDecisionNode[];
}

export interface Metric {
  name: string;
  value: number;
  description: string;
}

export interface NexusDashboardData {
  currentState: {
    title: string;
    metrics: Metric[];
  };
  predictiveScenarios: {
    name: string;
    description: string;
    outcome: string;
  }[];
  immersionDetails: {
    visuals: string;
    sensoryFeedback: string;
    emotionalOverlay: string;
  };
  decisionTree: HyperDecisionNode;
}

export interface QuantumTimeShiftData {
  optimalLifePathSummary: string;
  longTermProjections: {
    interval: string;
    health: number;
    wealth: number;
    fulfillment: number;
  }[];
  keyJunctures: {
    time: string;
    title: string;
    description: string;
    choices: {
      choice: string;
      outcome: string;
    }[];
  }[];
}

export interface SimpleMetric {
    name: string;
    value: number;
    description?: string;
}

export interface HyperRealityContinuumData {
    optimalLifePathSummary: string;
    currentState: {
        title: string;
        metrics: SimpleMetric[];
    };
    continuumFeedback: {
        visualTheme: string;
        hapticPattern: string;
        auditoryAmbiance: string;
    };
    decisionTree: HyperDecisionNode;
    keyJunctures: {
        time: string;
        title: string;
        description: string;
    }[];
}

export interface HyperRealityLiveData {
  optimalLifePathSummary: string;
  currentState: {
    title: string;
    metrics: { name: string; value: number }[];
  };
  continuumFeedback: {
    visualTheme: string;
    hapticPattern: string;
    auditoryAmbiance: string;
  };
  decisionTree: HyperDecisionNode;
  keyJunctures: {
    time: string;
    title: string;
    description: string;
  }[];
}

export interface MasteryMetrics {
    energy: number;
    health: number;
    productivity: number;
    social: number;
    finance: number;
    emotionalState: number;
}

export interface InfinityDecisionNode {
  name: string;
  energyImpact: number;
  healthImpact: number;
  productivityImpact: number;
  socialImpact: number;
  financeImpact: number;
  emotionalImpact: number;
  children?: InfinityDecisionNode[];
}

export interface GodModeInfinityConsciousnessData {
  transcendentGuidance: string;
  liveMetrics: MasteryMetrics;
  quantumMatrix: InfinityDecisionNode;
  omnipresenceFeed: {
      system: string;
      status: string;
      details: string;
  }[];
  temporalFlow: {
      era: string;
      event: string;
      significance: string;
  }[];
}

// Final Ultimate Feature: Hyper-Reality Evolution Engine
export type EvolutionMetrics = MasteryMetrics;
export type EvolutionDecisionNode = InfinityDecisionNode;

export interface HyperRealityEvolutionData {
  evolutionaryGuidance: string;
  liveMetrics: EvolutionMetrics;
  livingContinuumMatrix: EvolutionDecisionNode;
  omnipresenceFeed: {
    system: string;
    status: string; // e.g., 'Learning', 'Adapting', 'Optimizing'
    details: string;
  }[];
  evolutionaryTimeline: {
    epoch: string;
    focus: string;
    projectedGrowth: string;
  }[];
  sensoryFeedback: {
    visualTheme: string;
    hapticPattern: string;
    auditoryAmbiance: string;
  };
}
