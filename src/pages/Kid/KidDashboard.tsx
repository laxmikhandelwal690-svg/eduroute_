import { useKidAge } from './parts';
import MagicWorld from './dashboards/MagicWorld';
import JuniorAdventure from './dashboards/JuniorAdventure';
import ExplorerHub from './dashboards/ExplorerHub';
import ExcellenceDesk from './dashboards/ExcellenceDesk';
import SeniorStudio from './dashboards/SeniorStudio';

/**
 * Routes each student to one of five genuinely different dashboards
 * based on their class (Nursery → Class 12). College students never
 * reach this file — they keep the original dashboard.
 */
export const KidDashboard = () => {
  const group = useKidAge();

  switch (group.key) {
    case 'magic':
      return <MagicWorld />;
    case 'junior':
      return <JuniorAdventure />;
    case 'explorer':
      return <ExplorerHub />;
    case 'excellence':
      return <ExcellenceDesk />;
    case 'senior':
      return <SeniorStudio />;
    default:
      return <JuniorAdventure />;
  }
};

export default KidDashboard;
