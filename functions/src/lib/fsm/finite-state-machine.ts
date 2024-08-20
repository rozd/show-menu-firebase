interface StateTransition<State> {
  source: State;
  target: State;
  action?: () => void;
}

export class FiniteStateMachine<State> {
  private currentState: State;
  private transitions: StateTransition<State>[];

  constructor(initialState: State, transitions: StateTransition<State>[]) {
    this.currentState = initialState;
    this.transitions = transitions;
  }

  public getCurrentState(): State {
    return this.currentState;
  }

  public getTransition(to: State): StateTransition<State> | undefined {
    return this.transitions.find(
      (transition) => transition.source === this.currentState && transition.target === to
    );
  }

  public transition(to: State): void {
    const transition = this.getTransition(to);
    if (!transition) {
      throw new Error(`Invalid transition from ${this.currentState} to ${to}`);
    }
    this.currentState = to;
    transition.action?.();
  }
}
