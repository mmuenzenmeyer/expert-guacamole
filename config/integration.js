// Placeholder for future web app integration
// This file will be used to share scouting data and analysis between Discord bot and web app

export const WEB_APP_CONFIG = {
  phase: 1,
  status: 'Discord bot only',
  webAppLaunchEstimate: 'Q1 2026',
  features: {
    discordBot: {
      implemented: ['Rules Q&A', 'Strategy Advice'],
      planned: ['Live scouting pull', 'Alliance predictions']
    },
    webApp: {
      implemented: [],
      planned: [
        'Team dashboards',
        'Historical data tracking',
        'Alliance prediction algorithms',
        'FTC Scout API integration',
        'CSV export',
        'State/Regional/World comparisons'
      ]
    }
  }
};

// Future: API endpoints that web app will use
// export const API_ENDPOINTS = {
//   getTeamData: '/api/teams/:teamNumber',
//   getMatchHistory: '/api/teams/:teamNumber/matches',
//   predictAlliances: '/api/predict-alliances',
//   getAverages: '/api/averages/:region'
// };
