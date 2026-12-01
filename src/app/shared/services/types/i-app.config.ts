export interface IAppConfig {
  version: string;
  api: {
    url: string,
    contextRoot: string
  };
  /** When true, remote controllers return mocked data instead of calling the backend. */
  useMocks: boolean;
}
