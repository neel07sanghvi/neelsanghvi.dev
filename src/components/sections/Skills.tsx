import { motion } from "framer-motion";
import { useState, useMemo } from "react";
import TextReveal from "@/components/ui/TextReveal";
import SkillNode from "@/components/ui/SkillNode";
import ConstellationLines from "@/components/ui/ConstellationLines";
import SkillLegend from "@/components/ui/SkillLegend";
import { useIsMobile } from "@/hooks/use-mobile";

// Skill data aligned with resume categories
const skillsData = [
  // Languages cluster (top-center)
  { name: "Golang", category: "Languages", x: 48, y: 10, size: "lg" as const },
  { name: "Python", category: "Languages", x: 38, y: 16, size: "lg" as const },
  { name: "TypeScript", category: "Languages", x: 58, y: 16, size: "lg" as const },
  { name: "JavaScript", category: "Languages", x: 32, y: 8, size: "md" as const },
  { name: "SQL", category: "Languages", x: 64, y: 8, size: "md" as const },
  { name: "C++", category: "Languages", x: 48, y: 22, size: "sm" as const },

  // Backend cluster (left side)
  { name: "Node.js", category: "Backend", x: 12, y: 32, size: "lg" as const },
  { name: "Nest.js", category: "Backend", x: 22, y: 32, size: "md" as const },
  { name: "Express", category: "Backend", x: 8, y: 44, size: "md" as const },
  { name: "REST APIs", category: "Backend", x: 20, y: 46, size: "md" as const },
  { name: "WebSocket", category: "Backend", x: 10, y: 56, size: "sm" as const },
  { name: "JWT Auth", category: "Backend", x: 24, y: 56, size: "sm" as const },
  { name: "Temporal", category: "Backend", x: 16, y: 64, size: "md" as const },

  // AI & Search cluster (right side)
  { name: "LLMs", category: "AI & Search", x: 78, y: 28, size: "lg" as const },
  { name: "RAG", category: "AI & Search", x: 86, y: 36, size: "lg" as const },
  { name: "Multi-Agent", category: "AI & Search", x: 72, y: 38, size: "md" as const },
  { name: "LLM Evals", category: "AI & Search", x: 90, y: 44, size: "md" as const },
  { name: "Vector Search", category: "AI & Search", x: 76, y: 50, size: "md" as const },
  { name: "BM25", category: "AI & Search", x: 88, y: 52, size: "sm" as const },
  { name: "LangChain", category: "AI & Search", x: 82, y: 58, size: "sm" as const },
  { name: "Firecrawl", category: "AI & Search", x: 72, y: 60, size: "sm" as const },
  { name: "OCR", category: "AI & Search", x: 90, y: 62, size: "sm" as const },
  { name: "Typesense", category: "AI & Search", x: 80, y: 68, size: "sm" as const },

  // Database cluster (center-bottom)
  { name: "PostgreSQL", category: "Databases", x: 44, y: 52, size: "lg" as const },
  { name: "MongoDB", category: "Databases", x: 56, y: 48, size: "lg" as const },
  { name: "Redis", category: "Databases", x: 38, y: 62, size: "md" as const },
  { name: "Qdrant", category: "Databases", x: 50, y: 60, size: "md" as const },
  { name: "Supabase", category: "Databases", x: 60, y: 62, size: "sm" as const },
  { name: "Firebase", category: "Databases", x: 44, y: 70, size: "sm" as const },
  { name: "Prisma ORM", category: "Databases", x: 56, y: 70, size: "sm" as const },

  // DevOps cluster (bottom-right)
  { name: "AWS", category: "DevOps", x: 76, y: 82, size: "lg" as const },
  { name: "Docker", category: "DevOps", x: 68, y: 88, size: "md" as const },
  { name: "CI/CD", category: "DevOps", x: 84, y: 90, size: "md" as const },
  { name: "GitHub Actions", category: "DevOps", x: 72, y: 94, size: "sm" as const },
  { name: "Vercel", category: "DevOps", x: 88, y: 80, size: "sm" as const },
  { name: "EC2", category: "DevOps", x: 80, y: 96, size: "sm" as const },
];

// Category colors
const categoryColors: Record<string, string> = {
  Languages: "hsl(263, 70%, 71%)",     // purple
  Backend: "hsl(217, 92%, 69%)",       // blue
  "AI & Search": "hsl(45, 93%, 58%)",  // gold
  Databases: "hsl(330, 71%, 66%)",     // pink
  DevOps: "hsl(27, 96%, 61%)",        // orange
};

// Explicit connections for constellation lines
const explicitConnections = [
  // Languages cluster
  { from: "Golang", to: "Python" },
  { from: "Golang", to: "TypeScript" },
  { from: "Python", to: "JavaScript" },
  { from: "TypeScript", to: "SQL" },
  { from: "JavaScript", to: "C++" },
  { from: "SQL", to: "C++" },

  // Backend cluster
  { from: "Node.js", to: "Nest.js" },
  { from: "Node.js", to: "Express" },
  { from: "Express", to: "REST APIs" },
  { from: "Nest.js", to: "REST APIs" },
  { from: "Express", to: "WebSocket" },
  { from: "REST APIs", to: "JWT Auth" },
  { from: "WebSocket", to: "Temporal" },
  { from: "JWT Auth", to: "Temporal" },

  // AI & Search cluster
  { from: "LLMs", to: "RAG" },
  { from: "LLMs", to: "Multi-Agent" },
  { from: "RAG", to: "LLM Evals" },
  { from: "RAG", to: "Vector Search" },
  { from: "Vector Search", to: "BM25" },
  { from: "Multi-Agent", to: "LangChain" },
  { from: "LangChain", to: "Firecrawl" },
  { from: "LLM Evals", to: "OCR" },
  { from: "BM25", to: "Typesense" },
  { from: "Firecrawl", to: "OCR" },

  // Database cluster
  { from: "PostgreSQL", to: "MongoDB" },
  { from: "PostgreSQL", to: "Redis" },
  { from: "MongoDB", to: "Qdrant" },
  { from: "Redis", to: "Qdrant" },
  { from: "Qdrant", to: "Supabase" },
  { from: "Supabase", to: "Firebase" },
  { from: "Firebase", to: "Prisma ORM" },
  { from: "Supabase", to: "Prisma ORM" },

  // DevOps cluster
  { from: "AWS", to: "Docker" },
  { from: "AWS", to: "CI/CD" },
  { from: "AWS", to: "Vercel" },
  { from: "Docker", to: "GitHub Actions" },
  { from: "CI/CD", to: "GitHub Actions" },
  { from: "CI/CD", to: "EC2" },
  { from: "Vercel", to: "EC2" },
];

// Generate connections from explicit definitions
const generateConnections = () => {
  const connections: { from: { x: number; y: number }; to: { x: number; y: number }; color: string }[] = [];

  explicitConnections.forEach((conn) => {
    const fromSkill = skillsData.find((s) => s.name === conn.from);
    const toSkill = skillsData.find((s) => s.name === conn.to);

    if (fromSkill && toSkill) {
      connections.push({
        from: { x: fromSkill.x, y: fromSkill.y },
        to: { x: toSkill.x, y: toSkill.y },
        color: categoryColors[fromSkill.category],
      });
    }
  });

  return connections;
};

// Mobile grid view component
const MobileSkillsGrid = ({
  skills,
  activeCategory
}: {
  skills: typeof skillsData;
  activeCategory: string | null;
}) => {
  const groupedSkills = useMemo(() => {
    const groups: Record<string, typeof skillsData> = {};
    skills.forEach((skill) => {
      if (!groups[skill.category]) {
        groups[skill.category] = [];
      }
      groups[skill.category].push(skill);
    });
    return groups;
  }, [skills]);

  const categoriesToShow = activeCategory
    ? [activeCategory]
    : Object.keys(groupedSkills);

  return (
    <div className="space-y-6">
      {categoriesToShow.map((category, catIndex) => (
        <motion.div
          key={category}
          initial={{ opacity: 0, y: 20 }}
          whileInView={{ opacity: 1, y: 0 }}
          viewport={{ once: true }}
          transition={{ delay: catIndex * 0.1 }}
          className="space-y-3"
        >
          <div className="flex items-center gap-2">
            <div
              className="w-3 h-3 rounded-full"
              style={{ backgroundColor: categoryColors[category] }}
            />
            <h3 className="text-sm font-mono uppercase tracking-wider text-muted-foreground">
              {category}
            </h3>
          </div>
          <div className="flex flex-wrap gap-2">
            {groupedSkills[category]?.map((skill, i) => (
              <motion.span
                key={skill.name}
                initial={{ opacity: 0, scale: 0.8 }}
                whileInView={{ opacity: 1, scale: 1 }}
                viewport={{ once: true }}
                transition={{ delay: i * 0.03 }}
                className="px-3 py-1.5 text-sm rounded-full border backdrop-blur-sm"
                style={{
                  borderColor: `${categoryColors[skill.category]}40`,
                  backgroundColor: `${categoryColors[skill.category]}15`,
                  color: categoryColors[skill.category],
                }}
              >
                {skill.name}
              </motion.span>
            ))}
          </div>
        </motion.div>
      ))}
    </div>
  );
};

const Skills = () => {
  const [activeCategory, setActiveCategory] = useState<string | null>(null);
  const isMobile = useIsMobile();

  const connections = useMemo(() => generateConnections(), []);

  const categories = useMemo(() => {
    const cats = [...new Set(skillsData.map((s) => s.category))];
    return cats.map((cat) => ({
      name: cat,
      color: categoryColors[cat],
      count: skillsData.filter((s) => s.category === cat).length,
    }));
  }, []);

  const filteredSkills = activeCategory ? skillsData.filter((s) => s.category === activeCategory) : skillsData;

  const filteredConnections = activeCategory
    ? connections.filter((c) => {
        const skill1 = skillsData.find((s) => s.x === c.from.x && s.y === c.from.y);
        const skill2 = skillsData.find((s) => s.x === c.to.x && s.y === c.to.y);
        return skill1?.category === activeCategory || skill2?.category === activeCategory;
      })
    : connections;

  return (
    <section
      id="skills"
      className="relative min-h-screen py-24 md:py-32 overflow-hidden bg-section-skills"
    >
      {/* Static distant stars background */}
      <div className="absolute inset-0">
        {[...Array(30)].map((_, i) => (
          <div
            key={i}
            className="absolute w-0.5 h-0.5 bg-white/30 rounded-full"
            style={{
              left: `${(i * 37) % 100}%`,
              top: `${(i * 23) % 100}%`,
            }}
          />
        ))}
      </div>

      {/* Nebula glow */}
      <div className="absolute top-1/2 left-1/2 -translate-x-1/2 -translate-y-1/2 w-[800px] h-[800px] rounded-full opacity-20 blur-3xl bg-gradient-radial from-accent-purple/30 via-accent-blue/20 to-transparent" />

      <div className="container relative z-10 mx-auto px-6 max-w-6xl">
        {/* Section Header */}
        <div className="text-center mb-12 md:mb-16">
          <TextReveal>
            <motion.span
              className="inline-block px-4 py-1.5 text-sm font-mono text-accent-purple border border-accent-purple/30 rounded-full mb-6"
              initial={{ opacity: 0, scale: 0.9 }}
              whileInView={{ opacity: 1, scale: 1 }}
              viewport={{ once: true }}
            >
              The Constellation
            </motion.span>
          </TextReveal>

          <TextReveal delay={0.1}>
            <h2 className="text-4xl md:text-5xl lg:text-6xl font-heading font-bold text-foreground">
              Skills & Technologies
            </h2>
          </TextReveal>

          <TextReveal delay={0.2}>
            <p className="mt-4 text-lg text-muted-foreground max-w-2xl mx-auto">
              A universe of tools and technologies I work with
            </p>
          </TextReveal>
        </div>

        {/* Legend - hidden on mobile since categories are shown inline */}
        <div className="mb-8 hidden md:block">
          <SkillLegend categories={categories} activeCategory={activeCategory} onCategoryHover={setActiveCategory} />
        </div>

        {/* Conditional rendering: Constellation for desktop, Grid for mobile */}
        {isMobile ? (
          <MobileSkillsGrid skills={filteredSkills} activeCategory={activeCategory} />
        ) : (
          <motion.div
            className="relative w-full aspect-[16/10] md:aspect-[2/1] min-h-[400px] md:min-h-[500px]"
            initial={{ opacity: 0 }}
            whileInView={{ opacity: 1 }}
            viewport={{ once: true }}
            transition={{ duration: 0.8 }}
          >
            {/* Connection lines */}
            <ConstellationLines connections={filteredConnections} />

            {/* Skill nodes */}
            {filteredSkills.map((skill, index) => (
              <SkillNode
                key={skill.name}
                name={skill.name}
                category={skill.category}
                color={categoryColors[skill.category]}
                size={skill.size}
                x={skill.x}
                y={skill.y}
                delay={index * 0.03}
              />
            ))}
          </motion.div>
        )}

        {/* Total skills count */}
        <motion.div
          className="text-center mt-8"
          initial={{ opacity: 0 }}
          whileInView={{ opacity: 1 }}
          viewport={{ once: true }}
          transition={{ delay: 0.5 }}
        >
          <span className="text-sm font-mono text-muted-foreground">
            {skillsData.length} technologies across {categories.length} domains
          </span>
        </motion.div>
      </div>
    </section>
  );
};

export default Skills;
