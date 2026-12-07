// slices

export interface PromptState {
  // async action creator
  loading: boolean,
  response: string,
  error: string,
  // other
  question: string,
}
