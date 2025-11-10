declare module 'react-native-config' {
  interface Config {
    ENV: 'development' | 'production';
    API_HOST: string;
  }

  const config: Config;

  export default config;
}
