import { certificationsList, complementaryLearning, educationList } from "./credentials";
import { certificationsEn, coursesEn, educationEn } from "./en/credentials";
import { modulesEn, projectsEn } from "./en/projects";
import { stackEn } from "./en/stack";
import { featuredProjects, flagshipProject } from "./projects";
import { stackLayers } from "./stack";

/** Falla el build si se agrega un dato en español sin su traducción. */
function translated<T>(dictionary: Record<string, T>, key: string): T {
  const text = dictionary[key];
  if (!text) throw new Error(`Falta la traducción al inglés de "${key}"`);
  return text;
}

function localizeProject(project: typeof flagshipProject): typeof flagshipProject {
  return {
    ...project,
    ...translated(projectsEn, project.id),
    ...(project.modules && {
      modules: project.modules.map((mod) => ({ ...mod, ...translated(modulesEn, mod.repoUrl) })),
    }),
  };
}

export function getProjects(locale: string) {
  if (locale !== "en") return { flagshipProject, featuredProjects };
  return {
    flagshipProject: localizeProject(flagshipProject),
    featuredProjects: featuredProjects.map(localizeProject),
  };
}

export function getCredentials(locale: string) {
  if (locale !== "en") return { educationList, certificationsList, complementaryLearning };
  return {
    educationList: educationList.map((item) => ({ ...item, ...translated(educationEn, item.id) })),
    certificationsList: certificationsList.map((item) => ({ ...item, ...translated(certificationsEn, item.id) })),
    complementaryLearning: complementaryLearning.map((item) => ({ ...item, ...translated(coursesEn, item.name) })),
  };
}

export function getStackLayers(locale: string) {
  if (locale !== "en") return stackLayers;
  return stackLayers.map((layer) => ({ ...layer, ...translated(stackEn, layer.id) }));
}
