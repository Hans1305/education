import { skills, type Skill } from '@/lib/data';
import {
  Card,
  CardContent,
  CardHeader,
  CardTitle,
} from '@/components/ui/card';

export function SkillShowcase() {
  return (
    <section id="skills" className="container text-center">
      <h2 className="text-3xl font-as-header font-bold md:text-4xl text-as-charcoal">
        A World of Craftsmanship
      </h2>
      <p className="mt-4 max-w-2xl mx-auto text-as-darkgray md:text-lg font-as-body">
        From ancient traditions to modern interpretations, explore the rich tapestry of African artisan skills.
      </p>
      <div className="mt-10 grid grid-cols-2 gap-4 md:grid-cols-3 lg:grid-cols-6">
        {skills.map((skill: Skill) => (
          <Card key={skill.name} className="flex flex-col items-center justify-center text-center p-4 transition-all duration-300 hover:shadow-as-subtle hover:-translate-y-1 rounded-as-card bg-as-lightgray">
            <CardHeader className="p-2">
              <div className="mx-auto flex h-16 w-16 items-center justify-center rounded-full bg-primary/10 text-primary">
                <skill.Icon className="h-8 w-8" />
              </div>
            </CardHeader>
            <CardContent className="p-2">
              <CardTitle className="text-base font-semibold font-as-header text-as-charcoal">{skill.name}</CardTitle>
            </CardContent>
          </Card>
        ))}
      </div>
    </section>
  );
}
