// import { Zap, Sparkles, Star, Lightbulb, Palette, Code } from 'lucide-react';

// const icons = [Zap, Sparkles, Star, Lightbulb, Palette, Code];

// interface FloatingCardProps {
//   index: number;
// }

// export function FloatingCard({ index }: FloatingCardProps) {
//   const Icon = icons[index % icons.length];

//   // Generate dynamic positioning
//   const positions = [
//     { top: '10%', left: '5%', rotate: '-12deg' },
//     { top: '5%', right: '10%', rotate: '8deg' },
//     { top: '40%', left: '0%', rotate: '-5deg' },
//     { top: '35%', right: '0%', rotate: '15deg' },
//     { top: '70%', left: '8%', rotate: '10deg' },
//     { top: '65%', right: '5%', rotate: '-8deg' },
//   ];

//   const position = positions[index % positions.length];
//   const delay = index * 0.3;

//   return (
//     <div
//       className="absolute w-24 h-28 glass rounded-2xl p-4 flex flex-col items-center justify-center gap-2 animate-float shadow-lg"
//       style={{
//         ...position,
//         animationDelay: `${delay}s`,
//         animationDuration: `${5 + index * 0.5}s`
//       }}
//     >
//       <div className="w-10 h-10 rounded-xl primary-gradient flex items-center justify-center">
//         <Icon className="w-5 h-5 text-primary-foreground" />
//       </div>
//       <span className="text-xs font-medium text-foreground/80">想法 {index + 1}</span>
//     </div>
//   );
// }
