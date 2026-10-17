import { ExternalLink, Github } from 'lucide-react';
import { Badge } from '@/components/ui/badge';
import { Card, CardContent, CardHeader, CardTitle } from '@/components/ui/card';

interface Project {
  title: string;
  description: string;
  tech: string[];
  github?: string;
  live?: string; // optional deployed URL
}

const projects: Project[] = [
  {
    title: 'HimalAgri',
    description: 'A vernacular voice-first AI copilot delivering flood warnings and farm support via phone to rural communities.',
    tech: ['Python', 'AI/ML', 'Voice Interface'],
    github: 'https://github.com/Tenzinyo/HimalAgri',
  },
  {
    title: 'Druk-Budhar-Guard',
    description: 'Offline-capable edge geotechnical slope auditor and nature-based bio-engineering prescriber built for field use in Bhutan.',
    tech: ['Python', 'Edge AI', 'Geotechnical'],
    github: 'https://github.com/Tenzinyo/Druk-Budhar-Guard',
  },
  {
    title: 'Go-To-Market Tracker',
    description: 'A Customer Relationship Management tool designed to track and manage go-to-market sales pipelines.',
    tech: ['JavaScript', 'CRM', 'Full Stack'],
    github: 'https://github.com/Tenzinyo/go-to-market-tracker',
  },
  {
    title: 'Khake',
    description: 'A language learning app built to help users acquire new languages through interactive exercises.',
    tech: ['TypeScript', 'React'],
    github: 'https://github.com/Tenzinyo/Khake',
  },
  {
    title: 'LockedIn',
    description: 'A fraud detection system that identifies suspicious patterns in financial transactions using machine learning.',
    tech: ['Python', 'Machine Learning', 'Fraud Detection'],
    github: 'https://github.com/Tenzinyo/LockedIn',
  },
  {
    title: 'Backpacker Game',
    description: 'A global survival game requiring players to apply real-world science and linguistics knowledge to progress.',
    tech: ['Game Dev'],
    github: 'https://github.com/Tenzinyo/Backpacker-Game',
  },
  {
    title: 'E-Commerce Full Stack',
    description: 'A full-stack e-commerce platform with product listings, cart functionality, and order management.',
    tech: ['Python', 'Full Stack', 'Web'],
    github: 'https://github.com/Tenzinyo/e_commerce_full_stack',
  },
  {
    title: 'Yigu Dimi',
    description: 'A blogging website built with Astro for fast, content-focused publishing.',
    tech: ['Astro', 'TypeScript'],
    github: 'https://github.com/Tenzinyo/Yigu-Dimi',
  },
  {
    title: 'Urban Planning Analysis',
    description: 'Housing price prediction analysis for Washington State using machine learning and public datasets.',
    tech: ['Python', 'Data Science', 'Machine Learning'],
    github: 'https://github.com/Tenzinyo/urban_planning',
  },
];

const ProjectsSection = () => {
  return (
    <section id="projects" className="py-20 bg-muted/30">
      <div className="max-w-6xl mx-auto px-4 sm:px-6 lg:px-8">
        <h2 className="text-3xl sm:text-4xl font-bold text-foreground mb-12 text-center">
          Projects
        </h2>

        <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-6">
          {projects.map((project) => (
            <Card key={project.title} className="flex flex-col hover:shadow-lg transition-shadow duration-200">
              <CardHeader>
                <CardTitle className="text-xl text-foreground">{project.title}</CardTitle>
              </CardHeader>
              <CardContent className="flex flex-col flex-1 gap-4">
                <p className="text-muted-foreground text-sm leading-relaxed flex-1">
                  {project.description}
                </p>

                <div className="flex flex-wrap gap-2">
                  {project.tech.map((t) => (
                    <Badge key={t} variant="secondary" className="text-xs">
                      {t}
                    </Badge>
                  ))}
                </div>

                <div className="flex gap-3 pt-2">
                  {project.github && (
                    <a
                      href={project.github}
                      target="_blank"
                      rel="noopener noreferrer"
                      className="flex items-center gap-1.5 text-sm text-muted-foreground hover:text-primary transition-colors"
                    >
                      <Github className="h-4 w-4" />
                      Code
                    </a>
                  )}
                  {project.live && (
                    <a
                      href={project.live}
                      target="_blank"
                      rel="noopener noreferrer"
                      className="flex items-center gap-1.5 text-sm text-muted-foreground hover:text-primary transition-colors"
                    >
                      <ExternalLink className="h-4 w-4" />
                      Live
                    </a>
                  )}
                </div>
              </CardContent>
            </Card>
          ))}
        </div>
      </div>
    </section>
  );
};

export default ProjectsSection;
