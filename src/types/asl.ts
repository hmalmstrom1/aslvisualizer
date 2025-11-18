export interface ChoiceState {
  Next?: string;
  Default?: string;
  Choices: ChoiceOption[];
}

export interface ChoiceOption {
  Next: string;
  Condition: string;
}

export interface ASLState {
  Type: string;
  Comment?: string;
  InputPath?: string | null;
  OutputPath?: string | null;
  Next?: string;
  End?: boolean;
  Default?: string;
  Choices?: ChoiceOption[];
  Branches?: any[];
  [key: string]: any;
}

export interface ASLDefinition {
  Comment?: string;
  StartAt: string;
  States: {
    [key: string]: ASLState;
  };
  TimeoutSeconds?: number;
  Version?: string;
}
