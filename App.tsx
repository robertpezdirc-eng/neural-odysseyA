import React, { useState, useMemo } from 'react';
import Header from './components/Header';
import Sidebar, { Tool } from './components/Sidebar';
import StoryGenerator from './components/StoryGenerator';
import ImageGenerator from './components/ImageGenerator';
import GodModeGenerator from './components/GodModeGenerator';
import NexusAssistant from './components/NexusAssistant';
import VideoGenerator from './components/VideoGenerator';
import ScenarioSimulator from './components/ScenarioSimulator';
import MindMapGenerator from './components/MindMapGenerator';
import StrategicPlanner from './components/StrategicPlanner';
import ImageEditor from './components/ImageEditor';
import NexusDashboard from './components/NexusDashboard';
import QuantumTimeShiftSimulator from './components/QuantumTimeShiftSimulator';
import HyperRealityContinuum from './components/HyperRealityContinuum';
import HyperRealityLiveExperience from './components/HyperRealityLiveExperience';
import QuantumLifeMastery from './components/QuantumLifeMastery';
import GodModeInfinityConsciousness from './components/GodModeInfinityConsciousness';
import HyperRealityEvolutionEngine from './components/HyperRealityEvolutionEngine';


const App: React.FC = () => {
  const [activeTool, setActiveTool] = useState<Tool>('story');

  const ActiveComponent = useMemo(() => {
    switch (activeTool) {
      case 'story':
        return StoryGenerator;
      case 'image':
        return ImageGenerator;
      case 'god-mode':
        return GodModeGenerator;
      case 'nexus-assistant':
        return NexusAssistant;
      case 'video':
        return VideoGenerator;
      case 'scenario':
        return ScenarioSimulator;
      case 'mind-map':
        return MindMapGenerator;
      case 'strategic-plan':
        return StrategicPlanner;
      case 'image-editor':
        return ImageEditor;
      case 'nexus-dashboard':
        return NexusDashboard;
      case 'quantum-time-shift':
        return QuantumTimeShiftSimulator;
      case 'hyper-reality-continuum':
          return HyperRealityContinuum;
      case 'hyper-reality-live':
          return HyperRealityLiveExperience;
      case 'quantum-life-mastery':
          return QuantumLifeMastery;
      case 'godmode-infinity-consciousness':
          return GodModeInfinityConsciousness;
      case 'hyper-reality-evolution-engine':
          return HyperRealityEvolutionEngine;
      default:
        return StoryGenerator;
    }
  }, [activeTool]);

  return (
    <div className="h-screen w-screen bg-gray-900 text-gray-200 flex flex-col font-sans overflow-hidden">
      <Header />
      <div className="flex flex-grow overflow-hidden">
        <Sidebar activeTool={activeTool} onSelectTool={setActiveTool} />
        <main className="flex-grow p-6 md:p-8 lg:p-10 overflow-y-auto bg-gray-900/20">
            <ActiveComponent />
        </main>
      </div>
    </div>
  );
};

export default App;
