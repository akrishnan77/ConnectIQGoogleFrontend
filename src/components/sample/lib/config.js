const config = {
  initiateLoginEndpoint: 'https://superappuidev-dzgmgbhydeh7and2.eastus-01.azurewebsites.net/auth-start.html',
  clientId: 'b969a195-117e-4438-a672-3016c3ddd761',
  // initiateLoginEndpoint: process.env.REACT_APP_START_LOGIN_PAGE_URL,
  // clientId: process.env.REACT_APP_CLIENT_ID,
  apiEndpoint: process.env.REACT_APP_FUNC_ENDPOINT,
  apiName: process.env.REACT_APP_FUNC_NAME,
  envType: process.env.NODE_ENV
};

export default config;
