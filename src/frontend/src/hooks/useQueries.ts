import { useQuery } from "@tanstack/react-query";
import { type Question, Subject } from "../backend.d";
import { useActor } from "./useActor";

export function useQuestions(subject: Subject | null) {
  const { actor, isFetching } = useActor();
  return useQuery<Question[]>({
    queryKey: ["questions", subject],
    queryFn: async () => {
      if (!actor || !subject) return [];
      return actor.getQuestionsBySubject(subject);
    },
    enabled: !!actor && !isFetching && !!subject,
    staleTime: 5 * 60 * 1000,
  });
}

export { Subject };
