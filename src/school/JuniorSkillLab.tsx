import JuniorTopicExplorer from "./JuniorTopicExplorer";
import { useSchool } from "./SchoolState";
export default function JuniorSkillLab() {
  const { session } = useSchool();
  return (
    <div className="s-unified-junior-lab">
      <JuniorTopicExplorer key={`topics-${session.grade}`} />
    </div>
  );
}
