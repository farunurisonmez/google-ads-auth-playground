import type { GoogleAdsAccount, GoogleAdsCampaign } from "../services/GoogleAdsService";

export interface AppState {
  accessToken: string | null;
  accounts: GoogleAdsAccount[];
  selectedAccount: GoogleAdsAccount | null;
  campaigns: GoogleAdsCampaign[];
  isLoading: boolean;
  loadingText: string;
  errorMessage: string | null;
}

type StateListener = (state: AppState) => void;

const INITIAL_STATE: AppState = {
  accessToken: null,
  accounts: [],
  selectedAccount: null,
  campaigns: [],
  isLoading: false,
  loadingText: "Processing...",
  errorMessage: null,
};

export class AppStore {
  private state: AppState;
  private readonly listeners = new Set<StateListener>();

  constructor(initialState: AppState = INITIAL_STATE) {
    this.state = { ...initialState };
  }

  public getState(): AppState {
    return {
      ...this.state,
      accounts: [...this.state.accounts],
      campaigns: [...this.state.campaigns],
    };
  }

  public subscribe(listener: StateListener): () => void {
    this.listeners.add(listener);
    listener(this.getState());

    return () => {
      this.listeners.delete(listener);
    };
  }

  public setAccessToken(accessToken: string | null): void {
    this.patch({ accessToken });
  }

  public setAccounts(accounts: GoogleAdsAccount[]): void {
    this.patch({ accounts: [...accounts] });
  }

  public setSelectedAccount(selectedAccount: GoogleAdsAccount | null): void {
    this.patch({ selectedAccount });
  }

  public setCampaigns(campaigns: GoogleAdsCampaign[]): void {
    this.patch({ campaigns: [...campaigns] });
  }

  public setLoading(isLoading: boolean, loadingText?: string): void {
    this.patch({
      isLoading,
      loadingText: loadingText ?? this.state.loadingText,
    });
  }

  public setErrorMessage(errorMessage: string | null): void {
    this.patch({ errorMessage });
  }

  private patch(partial: Partial<AppState>): void {
    this.state = {
      ...this.state,
      ...partial,
    };
    this.notify();
  }

  private notify(): void {
    const snapshot = this.getState();
    for (const listener of this.listeners) {
      listener(snapshot);
    }
  }
}
