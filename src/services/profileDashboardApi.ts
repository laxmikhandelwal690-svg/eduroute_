import { apiGetProfileDashboard } from '../utils/authApi';
import { BACKEND_ENABLED } from '../utils/backendSwitch';
import { PROFILE_DASHBOARD_MOCK, type ProfileDashboardData } from '../data/profileMockData';

export const getProfileDashboardData = async (): Promise<ProfileDashboardData> => {
  // ⏸️ TEMPORARY: backend wiring stopped — serve the local mock directly.
  if (!BACKEND_ENABLED) {
    return PROFILE_DASHBOARD_MOCK;
  }
  const response = await apiGetProfileDashboard();
  return response.data as ProfileDashboardData;
};
