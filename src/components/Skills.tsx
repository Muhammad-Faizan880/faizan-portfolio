import React, { useEffect, useState } from 'react';
import { motion, AnimatePresence, useAnimationControls } from 'framer-motion';
import {
  Code2,
  Layers,
  Palette,
  Cpu,
  ShieldCheck,
} from 'lucide-react';
import { SKILL_CATEGORIES } from '../data/portfolioData';
import { TiltContainer } from './MotionHelper';
import { InteractiveAuthSimulator } from './InteractiveAuthSimulator';

export const Skills: React.FC = () => {
  const [activeCategoryIndex, setActiveCategoryIndex] = useState(0);
  const [hoveredCategoryIndex, setHoveredCategoryIndex] = useState<number | null>(null);
  const highlightedCategoryIndex = hoveredCategoryIndex ?? activeCategoryIndex;
  const ballControls = useAnimationControls();

  useEffect(() => {
    void ballControls.start({
      left: `${highlightedCategoryIndex * 32 + 10}px`,
      bottom: `${48 + highlightedCategoryIndex * 20}px`,
      y: [0, -8, 0],
      transition: {
        left: { type: 'tween', duration: 0.5, ease: [0.42, 0, 0.58, 1] },
        bottom: { type: 'tween', duration: 0.5, ease: [0.42, 0, 0.58, 1] },
        y: { type: 'tween', duration: 0.5, times: [0, 0.5, 1], ease: [0.42, 0, 0.58, 1] },
      },
    });
  }, [ballControls, highlightedCategoryIndex]);

  const getCategoryIcon = (iconName: string, isWhite = false) => {
    const cls = `w-5 h-5 ${isWhite ? 'text-white' : 'text-olive'}`;
    switch (iconName) {
      case 'code':
        return <Code2 className={cls} />;
      case 'layers':
        return <Layers className={cls} />;
      case 'palette':
        return <Palette className={cls} />;
      case 'cpu':
        return <Cpu className={cls} />;
      case 'shield':
        return <ShieldCheck className={cls} />;
      default:
        return <Code2 className={cls} />;
    }
  };

  const activeCategory = SKILL_CATEGORIES[activeCategoryIndex];

  return (
    <section id="skills" className="py-16 md:py-32 border-t border-sage relative isolate overflow-hidden bg-white">

      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
        {/* Section Header */}
        <div className="flex flex-col sm:flex-row sm:items-end justify-between mb-8 sm:mb-10 gap-4">
          <div className="max-w-2xl">
            <h2 className="max-w-3xl text-3xl sm:text-4xl lg:text-5xl font-bold tracking-tight text-charcoal leading-[1.12]">
              Battle-tested technical stack &amp; <span className="text-olive">engineering standards.</span>
            </h2>
          </div>

          {/* Stair indicator beside the section heading */}
          <div
            className="relative h-[100px] w-[128px] self-end hidden sm:flex items-end"
            aria-label="Active skill category staircase"
            onMouseLeave={() => setHoveredCategoryIndex(null)}
          >
            {[40, 60, 80, 100].map((height, idx) => (
              <div
                key={height}
                className="relative w-5 mr-3"
                style={{ height }}
              >
                <motion.div
                  className={`absolute inset-x-0 bottom-0 h-full rounded-t-md border ${
                    idx <= highlightedCategoryIndex
                      ? 'bg-olive/15 border-olive/50'
                      : 'bg-offwhite border-sage/80'
                  }`}
                  animate={{
                    backgroundColor:
                      idx === highlightedCategoryIndex
                        ? 'rgba(82,94,55,0.28)'
                        : idx < highlightedCategoryIndex
                          ? 'rgba(82,94,55,0.12)'
                          : 'rgba(248,250,239,1)',
                  }}
                  transition={{ duration: 0.2 }}
                />
              </div>
            ))}
            <motion.div
              className="absolute z-10 w-5 h-5 rounded-full bg-olive border-[3px] border-white shadow-[0_8px_18px_rgba(82,94,55,0.42)]"
              initial={{ left: '10px', bottom: '48px', y: 0, scaleX: 1, scaleY: 1 }}
              animate={ballControls}
              style={{ x: '-50%' }}
            />
          </div>
        </div>

        {/* Underline tabs keep the active domain selection clear without card tiles */}
        <div
          className="relative mb-2"
          role="tablist"
          aria-label="Technical skill domains"
          onMouseLeave={() => setHoveredCategoryIndex(null)}
          onBlur={(event) => {
            if (!event.currentTarget.contains(event.relatedTarget as Node | null)) {
              setHoveredCategoryIndex(null);
            }
          }}
        >
          <div className="skills-tabs-scrollbar overflow-x-auto pb-1 border-b border-sage">
            <div className="flex w-max min-w-full items-center">
          {SKILL_CATEGORIES.map((cat, idx) => {
            const isActive = idx === activeCategoryIndex;
            const isHighlighted = idx === highlightedCategoryIndex;
            return (
              <button
                key={cat.category}
                type="button"
                role="tab"
                id={`skill-tab-${idx}`}
                aria-controls="skills-panel"
                aria-selected={isActive}
                title={cat.description}
                onClick={() => setActiveCategoryIndex(idx)}
                onMouseEnter={() => setHoveredCategoryIndex(idx)}
                onFocus={() => setHoveredCategoryIndex(idx)}
                className={`relative inline-flex min-w-max items-center gap-2.5 py-2.5 px-4 mr-3 sm:mr-4 rounded-full border text-left transition-all cursor-pointer group select-none ${
                  isActive
                    ? 'border-olive/20 bg-olive-50/70 text-olive shadow-2xs'
                    : isHighlighted
                      ? 'border-olive/15 bg-olive-light/30 text-olive/80'
                      : 'border-sage/30 bg-white text-muted hover:border-olive/25 hover:text-olive'
                }`}
              >
              
                <span className="text-sm font-bold text-charcoal group-hover:text-olive transition-colors">
                  {cat.category}
                </span>
                <span className={`text-xs font-mono ${isActive ? 'text-olive font-bold' : 'text-muted'}`}>
                  {cat.skills.length}
                </span>
              </button>
            );
          })}
            </div>
          </div>
        </div>

        {/* Active category details and the always-on architecture lab */}
        <div
          id="skills-panel"
          role="tabpanel"
          aria-labelledby={`skill-tab-${activeCategoryIndex}`}
          tabIndex={0}
          className="grid grid-cols-1 lg:grid-cols-12 gap-5 lg:gap-6 items-start"
        >
          <div className="lg:col-span-7 min-w-0">
            <div className="flex items-start justify-between gap-4 pb-4 mt-3 mb-2 border-b border-sage">
              <div className="flex items-start gap-3">
                <div className="w-10 h-10 rounded-xl bg-olive-light border border-sage flex items-center justify-center shrink-0">
                  {getCategoryIcon(activeCategory.icon)}
                </div>
                <div>
                 
                  <h3 className="text-lg sm:text-xl font-bold text-charcoal leading-tight">
                    {activeCategory.category}
                  </h3>
                  <p className="mt-1 text-xs sm:text-sm text-muted leading-relaxed">
                    {activeCategory.description}
                  </p>
                </div>
              </div>
              <span className="text-xs font-mono font-bold text-olive shrink-0">
                {activeCategory.skills.length} skills
              </span>
            </div>

            <AnimatePresence mode="wait">
              <motion.div
                key={activeCategory.category}
                initial={{ opacity: 0, y: 10 }}
                animate={{ opacity: 1, y: 0 }}
                exit={{ opacity: 0, y: -6 }}
                transition={{ duration: 0.24 }}
                className="relative"
              >
                <span className="absolute left-[13px] top-5 bottom-5 w-px bg-sage" />
                {activeCategory.skills.map((skill, idx) => (
                  <div
                    key={skill.name}
                    className="relative grid grid-cols-[28px_minmax(0,1fr)_auto] sm:grid-cols-[32px_minmax(0,1fr)_auto] gap-3 items-start py-4  group"
                  >
                    <span className="relative z-10 w-7 h-7 rounded-full bg-white border border-sage group-hover:border-olive flex items-center justify-center text-[10px] font-mono font-semibold text-olive transition-colors">
                      {String(idx + 1).padStart(2, '0')}
                    </span>
                    <div className="min-w-0">
                      <h4 className="text-base font-bold text-charcoal leading-snug">
                        {skill.name}
                      </h4>
                      <p className="mt-1 text-xs sm:text-sm text-muted leading-relaxed">
                        {skill.note}
                      </p>
                    </div>
                    <span className="text-xs font-mono font-bold px-2.5 py-1 rounded-lg bg-olive-light text-olive border border-sage shrink-0">
                      {skill.level}
                    </span>
                  </div>
                ))}
              </motion.div>
            </AnimatePresence>
          </div>

          <div className="lg:col-span-5 w-full">
           
            <TiltContainer maxTilt={3} className="w-full">
              <InteractiveAuthSimulator />
            </TiltContainer>
            <p className="mt-3 px-1 text-xs text-muted leading-relaxed">
              Live demo: JWT refresh flow and protected route access.
            </p>
          </div>
        </div>

      </div>
    </section>
  );
};
