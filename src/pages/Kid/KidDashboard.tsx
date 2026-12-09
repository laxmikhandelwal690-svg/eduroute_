import ClassDashboard from './ClassDashboard';

/**
 * Kid home — routes to THIS student's per-class dashboard.
 * Every class has its own folder (content/classes/<class>/) with its own
 * dashboard config, so class dashboards are never merged. The previous
 * five shared age-group dashboards are superseded by ClassDashboard.
 */
export const KidDashboard = () => <ClassDashboard />;

export default KidDashboard;
