import { useState } from 'react';
import { motion, AnimatePresence } from 'motion/react';
import { 
  BrainCircuit, 
  Layers, 
  Minimize2, 
  Maximize2, 
  Zap, 
  DoorOpen, 
  Combine,
  ArrowRight,
  BookOpen
} from 'lucide-react';

type Architecture = {
  id: string;
  title: string;
  shortDesc: string;
  description: string;
  icon: React.ElementType;
  color: string;
  highlights: string[];
};

const architectures: Architecture[] = [
  {
    id: 'mha',
    title: 'Multi-Head Attention (MHA)',
    shortDesc: 'The classic foundation from "Attention Is All You Need".',
    description: 'Multi-Head Attention allows the model to jointly attend to information from different representation subspaces at different positions. It computes multiple attention weighted sums in parallel (heads), which are then concatenated. While powerful, it requires storing Key and Value matrices for every single head, leading to massive memory consumption during inference (the KV cache bottleneck).',
    icon: BrainCircuit,
    color: 'bg-[#FF90E8]',
    highlights: ['Foundation of modern LLMs', 'High memory usage', 'Parallel attention heads']
  },
  {
    id: 'gqa',
    title: 'Grouped-Query Attention (GQA)',
    shortDesc: 'Balances performance and efficiency by grouping heads.',
    description: 'Grouped-Query Attention mitigates the KV cache bottleneck of MHA. Instead of having a separate Key and Value head for every Query head, GQA groups multiple Query heads to share a single Key/Value pair. This drastically reduces the memory bandwidth required during decoding while maintaining performance much closer to MHA than the extreme Multi-Query Attention (MQA).',
    icon: Layers,
    color: 'bg-[#FFC900]',
    highlights: ['Reduces KV cache size', 'Shares KV heads across queries', 'Standard in Llama 2/3']
  },
  {
    id: 'mla',
    title: 'Multi-Head Latent Attention (MLA)',
    shortDesc: 'Compresses the KV cache into a smaller latent space.',
    description: 'Introduced by DeepSeek, MLA takes a different approach to the KV cache problem. Instead of sharing heads like GQA, it compresses the Keys and Values into a much smaller latent space representation. During generation, it projects this latent representation back. This achieves extreme memory efficiency without forcing queries to share the exact same keys.',
    icon: Minimize2,
    color: 'bg-[#00E5FF]',
    highlights: ['DeepSeek innovation', 'Latent space compression', 'Extreme memory efficiency']
  },
  {
    id: 'swa',
    title: 'Sliding Window Attention (SWA)',
    shortDesc: 'Restricts attention to a local window of tokens.',
    description: 'Standard attention has quadratic complexity because every token looks at every previous token. Sliding Window Attention restricts this: a token only attends to a fixed number of recent previous tokens (the window). This reduces computational complexity to linear for long sequences. It is often combined with GQA (e.g., in Gemma 3) to handle massive context windows efficiently.',
    icon: Maximize2,
    color: 'bg-[#00FF41]',
    highlights: ['Linear scaling for long context', 'Local token focus', 'Used in Mistral & Gemma']
  },
  {
    id: 'dsa',
    title: 'DeepSeek Sparse Attention (DSA)',
    shortDesc: 'A highly efficient sparse attention variant.',
    description: 'DeepSeek Sparse Attention modifies the sliding-window approach to be even more efficient. By intelligently selecting which tokens to attend to rather than just a naive local window, it maintains high accuracy while dropping the vast majority of attention computations. When combined with MLA, it creates a highly optimized inference engine.',
    icon: Zap,
    color: 'bg-[#FF5757]',
    highlights: ['Intelligent token selection', 'Massive compute reduction', 'Pairs well with MLA']
  },
  {
    id: 'gated',
    title: 'Gated Attention',
    shortDesc: 'Adds a gating mechanism to control attention flow.',
    description: 'Gated Attention introduces a learnable gating mechanism to the attention output. Before the attention result is added to the residual stream, a gate (often a sigmoid function of the input) decides how much of the attention output should actually be used. This improves training stability and allows the model to dynamically ignore the attention mechanism when it is not needed.',
    icon: DoorOpen,
    color: 'bg-[#B28DFF]',
    highlights: ['Dynamic information flow', 'Improved training stability', 'Learnable gating mechanism']
  },
  {
    id: 'hybrid',
    title: 'Hybrid Attention',
    shortDesc: 'Combines exact attention with linear RNNs/SSMs.',
    description: 'Hybrid architectures aim for the best of both worlds: the exact recall capabilities of standard attention and the infinite context / linear scaling of State Space Models (SSMs) or linear RNNs. Examples include Gated DeltaNet (Qwen3-Next), Kimi Linear, Ling 2.5 (Lightning Attention), and Nemotron/Mamba-2. They typically interleave attention layers with recurrent layers.',
    icon: Combine,
    color: 'bg-[#FF8C42]',
    highlights: ['Mixes Attention & SSMs/RNNs', 'Best of both worlds', 'Future of long-context LLMs']
  }
];

export default function App() {
  const [activeId, setActiveId] = useState<string>(architectures[0].id);

  const activeArch = architectures.find(a => a.id === activeId) || architectures[0];

  return (
    <div className="min-h-screen bg-[#E4E3E0] text-black font-sans selection:bg-black selection:text-white p-4 md:p-8">
      <div className="max-w-7xl mx-auto">
        
        {/* Header */}
        <header className="mb-12 border-4 border-black bg-white p-6 md:p-10 shadow-[8px_8px_0px_0px_rgba(0,0,0,1)] transform -rotate-1">
          <div className="flex flex-col md:flex-row justify-between items-start md:items-center gap-6">
            <div>
              <h1 className="text-4xl md:text-6xl font-black uppercase tracking-tighter mb-2">
                LLM Attention <br/> Variants
              </h1>
              <p className="text-xl font-bold border-l-4 border-black pl-4">
                A Visual Guide to Modern Architectures
              </p>
            </div>
            <a 
              href="https://magazine.sebastianraschka.com/p/visual-attention-variants" 
              target="_blank" 
              rel="noopener noreferrer"
              className="group flex items-center gap-2 bg-[#FF90E8] border-4 border-black px-6 py-3 font-bold text-lg shadow-[4px_4px_0px_0px_rgba(0,0,0,1)] hover:shadow-none hover:translate-x-1 hover:translate-y-1 transition-all"
            >
              <BookOpen className="w-6 h-6" />
              Read Original Article
            </a>
          </div>
        </header>

        <div className="grid grid-cols-1 lg:grid-cols-12 gap-8">
          
          {/* Sidebar / List */}
          <div className="lg:col-span-5 flex flex-col gap-4">
            {architectures.map((arch) => {
              const isActive = activeId === arch.id;
              const Icon = arch.icon;
              return (
                <button
                  key={arch.id}
                  onClick={() => setActiveId(arch.id)}
                  className={`
                    flex items-center gap-4 p-4 border-4 border-black text-left transition-all
                    ${isActive 
                      ? `${arch.color} shadow-none translate-x-1 translate-y-1` 
                      : `bg-white shadow-[6px_6px_0px_0px_rgba(0,0,0,1)] hover:shadow-[2px_2px_0px_0px_rgba(0,0,0,1)] hover:translate-x-1 hover:translate-y-1`
                    }
                  `}
                >
                  <div className={`p-3 border-2 border-black ${isActive ? 'bg-white' : arch.color}`}>
                    <Icon className="w-6 h-6" strokeWidth={3} />
                  </div>
                  <div>
                    <h3 className="font-black text-lg uppercase tracking-tight">{arch.title}</h3>
                    <p className="font-medium text-sm opacity-80">{arch.shortDesc}</p>
                  </div>
                  {isActive && (
                    <ArrowRight className="w-6 h-6 ml-auto" strokeWidth={3} />
                  )}
                </button>
              );
            })}
          </div>

          {/* Main Content Area */}
          <div className="lg:col-span-7">
            <AnimatePresence mode="wait">
              <motion.div
                key={activeArch.id}
                initial={{ opacity: 0, y: 20, rotate: -2 }}
                animate={{ opacity: 1, y: 0, rotate: 0 }}
                exit={{ opacity: 0, y: -20, rotate: 2 }}
                transition={{ duration: 0.3, type: "spring", bounce: 0.4 }}
                className={`h-full border-4 border-black ${activeArch.color} p-6 md:p-10 shadow-[12px_12px_0px_0px_rgba(0,0,0,1)] flex flex-col`}
              >
                <div className="flex items-center gap-4 mb-8 bg-white border-4 border-black p-4 w-fit shadow-[4px_4px_0px_0px_rgba(0,0,0,1)]">
                  <activeArch.icon className="w-10 h-10" strokeWidth={2.5} />
                  <h2 className="text-3xl md:text-4xl font-black uppercase tracking-tighter">
                    {activeArch.title}
                  </h2>
                </div>

                <div className="bg-white border-4 border-black p-6 md:p-8 shadow-[6px_6px_0px_0px_rgba(0,0,0,1)] mb-8 flex-grow">
                  <p className="text-lg md:text-xl font-medium leading-relaxed">
                    {activeArch.description}
                  </p>
                </div>

                <div className="mt-auto">
                  <h4 className="font-black text-xl uppercase mb-4 bg-black text-white inline-block px-4 py-1 transform -rotate-1">
                    Key Highlights
                  </h4>
                  <div className="flex flex-wrap gap-3">
                    {activeArch.highlights.map((highlight, idx) => (
                      <span 
                        key={idx}
                        className="bg-white border-4 border-black px-4 py-2 font-bold shadow-[4px_4px_0px_0px_rgba(0,0,0,1)]"
                      >
                        {highlight}
                      </span>
                    ))}
                  </div>
                </div>
              </motion.div>
            </AnimatePresence>
          </div>

        </div>
      </div>
    </div>
  );
}
