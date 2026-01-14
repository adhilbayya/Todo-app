import OpenProjectSetup from "@/app/components/openproject/OpenProjectSetup";
import { getProjects } from "@/app/lib/openprojects/openprojects";
import {
  Card,
  CardContent,
  CardDescription,
  CardHeader,
  CardTitle,
} from "@/components/ui/card";

export default async function OpenProjects() {
  const { projects, projectCount, error, userNotCreated } = await getProjects();

  if (userNotCreated) {
    return (
      <div className="flex flex-col justify-center items-center">
        <OpenProjectSetup />
      </div>
    );
  }

  if (error) {
    return (
      <div>
        <h2>Error</h2>
        <p>{error}</p>
      </div>
    );
  }
  return (
    <div className="max-w-4xl mx-auto mt-30">
      <div className="grid gap-4 md:grid-cols-2 lg:grid-cols-3">
        {projects?.map((project: any) => (
          <Card key={project.id} className="bg-brand-surface">
            <CardHeader>
              <CardTitle className="text-xl font-semibold text-blue-400">
                {project.name}
              </CardTitle>
            </CardHeader>
            <CardContent>
              <CardDescription className="text-sm text-brand-text-secondary mb-2">
                <div>
                  Status:{" "}
                  <span className="text-brand-text-secondary font-medium">
                    {project.status}
                  </span>
                </div>
              </CardDescription>
              <CardDescription>
                {project.description &&
                  project.description !== "No description" && (
                    <p className="mb-4 text-sm text-brand-text-secondary line-clamp-3">
                      {project.description}
                    </p>
                  )}
              </CardDescription>
            </CardContent>
          </Card>
        ))}
      </div>
    </div>
  );
}
