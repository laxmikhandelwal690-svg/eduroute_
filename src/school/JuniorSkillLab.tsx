import JuniorTopicExplorer from "./JuniorTopicExplorer";
import ConceptCreationLab from "./ConceptCreationLab";
import AlgorithmLogicXRay from "./AlgorithmLogicXRay";
import { useSchool } from "./SchoolState";
export default function JuniorSkillLab() {
  const { session } = useSchool();
  return (
    <div className="s-unified-junior-lab">
      <JuniorTopicExplorer key={`topics-${session.grade}`} />
      <AlgorithmLogicXRay key={`logic-${session.grade}`} />
      <div id="creation-mission" className="s-creation-mission-anchor">
        <ConceptCreationLab key={`creation-${session.grade}`} />
      </div>
    </div>
  );
}
