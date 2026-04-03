import type { TutorialStep } from "../../types/tutorial";

interface GuidedTutorialController {
  start(steps: TutorialStep[]): void;
  recalculate(): void;
  stop(markCompleted?: boolean): void;
}

interface GuidedTutorialOptions {
  storageKey?: string;
}

const DEFAULT_STORAGE_KEY = "tutorial_completed";
const SPOTLIGHT_PADDING = 10;
const TOOLTIP_GAP = 14;
const VIEWPORT_MARGIN = 12;

class GuidedTutorial implements GuidedTutorialController {
  private readonly storageKey: string;
  private readonly blockerElement: HTMLDivElement;
  private readonly spotlightElement: HTMLDivElement;
  private readonly tooltipElement: HTMLDivElement;
  private readonly progressElement: HTMLSpanElement;
  private readonly textElement: HTMLParagraphElement;
  private readonly previousButton: HTMLButtonElement;
  private readonly nextButton: HTMLButtonElement;
  private readonly skipButton: HTMLButtonElement;
  private readonly resizeHandler = () => this.recalculate();
  private readonly scrollHandler = () => this.recalculate();
  private steps: TutorialStep[] = [];
  private currentStepIndex = 0;
  private active = false;

  constructor(options: GuidedTutorialOptions = {}) {
    this.storageKey = options.storageKey ?? DEFAULT_STORAGE_KEY;

    this.blockerElement = document.createElement("div");
    this.blockerElement.className = "tutorial-blocker";
    this.blockerElement.hidden = true;
    this.blockerElement.addEventListener("click", (event) => {
      event.preventDefault();
      event.stopPropagation();
    });
    this.blockerElement.addEventListener("mousedown", (event) => {
      event.preventDefault();
      event.stopPropagation();
    });

    this.spotlightElement = document.createElement("div");
    this.spotlightElement.className = "tutorial-spotlight";
    this.spotlightElement.hidden = true;

    this.tooltipElement = document.createElement("div");
    this.tooltipElement.className = "tutorial-tooltip";
    this.tooltipElement.hidden = true;

    const header = document.createElement("div");
    header.className = "tutorial-tooltip-header";

    this.progressElement = document.createElement("span");
    this.progressElement.className = "tutorial-progress";

    this.skipButton = document.createElement("button");
    this.skipButton.type = "button";
    this.skipButton.className = "tutorial-btn tutorial-btn-ghost";
    this.skipButton.textContent = "Skip";
    this.skipButton.addEventListener("click", (event) => {
      event.preventDefault();
      event.stopPropagation();
      this.completeTutorial();
    });

    header.append(this.progressElement, this.skipButton);

    this.textElement = document.createElement("p");
    this.textElement.className = "tutorial-text";

    const footer = document.createElement("div");
    footer.className = "tutorial-tooltip-actions";

    this.previousButton = document.createElement("button");
    this.previousButton.type = "button";
    this.previousButton.className = "tutorial-btn tutorial-btn-secondary";
    this.previousButton.textContent = "Back";
    this.previousButton.addEventListener("click", (event) => {
      event.preventDefault();
      event.stopPropagation();
      this.previousStep();
    });

    this.nextButton = document.createElement("button");
    this.nextButton.type = "button";
    this.nextButton.className = "tutorial-btn tutorial-btn-primary";
    this.nextButton.addEventListener("click", (event) => {
      event.preventDefault();
      event.stopPropagation();
      this.nextStep();
    });

    footer.append(this.previousButton, this.nextButton);
    this.tooltipElement.append(header, this.textElement, footer);
    this.tooltipElement.addEventListener("click", (event) => {
      event.stopPropagation();
    });
  }

  public start(steps: TutorialStep[]): void {
    if (this.isCompleted()) {
      return;
    }

    this.steps = steps;
    this.currentStepIndex = 0;

    if (this.steps.length === 0) {
      return;
    }

    this.ensureMounted();
    this.active = true;
    this.blockerElement.hidden = false;
    this.bindWindowListeners();
    this.showStep(this.currentStepIndex);
  }

  public recalculate(): void {
    if (!this.active) {
      return;
    }

    const currentStep = this.steps[this.currentStepIndex];
    if (!currentStep) {
      return;
    }

    const target = document.querySelector<HTMLElement>(currentStep.elementSelector);
    if (!target) {
      return;
    }

    const rect = target.getBoundingClientRect();
    const pageLeft = rect.left + window.scrollX;
    const pageTop = rect.top + window.scrollY;

    const spotlightWidth = rect.width + SPOTLIGHT_PADDING * 2;
    const spotlightHeight = rect.height + SPOTLIGHT_PADDING * 2;
    const spotlightLeft = pageLeft - SPOTLIGHT_PADDING;
    const spotlightTop = pageTop - SPOTLIGHT_PADDING;

    this.spotlightElement.style.left = `${spotlightLeft}px`;
    this.spotlightElement.style.top = `${spotlightTop}px`;
    this.spotlightElement.style.width = `${spotlightWidth}px`;
    this.spotlightElement.style.height = `${spotlightHeight}px`;

    this.positionTooltip(
      {
        left: spotlightLeft,
        top: spotlightTop,
        width: spotlightWidth,
        height: spotlightHeight,
      },
      currentStep.position,
    );
  }

  public stop(markCompleted = false): void {
    this.active = false;
    this.unbindWindowListeners();
    this.blockerElement.hidden = true;
    this.spotlightElement.hidden = true;
    this.tooltipElement.hidden = true;

    if (markCompleted) {
      this.markCompleted();
    }
  }

  private showStep(stepIndex: number): void {
    if (stepIndex < 0 || stepIndex >= this.steps.length) {
      this.stop(true);
      return;
    }

    const step = this.steps[stepIndex];
    const target = document.querySelector<HTMLElement>(step.elementSelector);
    if (!target) {
      this.showStep(stepIndex + 1);
      return;
    }

    this.currentStepIndex = stepIndex;
    this.progressElement.textContent = `Step ${this.currentStepIndex + 1}/${this.steps.length}`;
    this.textElement.textContent = step.text;

    this.previousButton.disabled = this.currentStepIndex === 0;
    this.nextButton.textContent = this.currentStepIndex === this.steps.length - 1 ? "Done" : "Next";

    this.spotlightElement.hidden = false;
    this.tooltipElement.hidden = false;
    this.recalculate();
  }

  private nextStep(): void {
    if (this.currentStepIndex >= this.steps.length - 1) {
      this.completeTutorial();
      return;
    }
    this.showStep(this.currentStepIndex + 1);
  }

  private previousStep(): void {
    if (this.currentStepIndex <= 0) {
      return;
    }
    this.showStep(this.currentStepIndex - 1);
  }

  private positionTooltip(
    target: { left: number; top: number; width: number; height: number },
    position: TutorialStep["position"],
  ): void {
    const tooltipRect = this.tooltipElement.getBoundingClientRect();
    let left = target.left;
    let top = target.top;

    if (position === "top") {
      left = target.left + target.width / 2 - tooltipRect.width / 2;
      top = target.top - tooltipRect.height - TOOLTIP_GAP;
    }

    if (position === "bottom") {
      left = target.left + target.width / 2 - tooltipRect.width / 2;
      top = target.top + target.height + TOOLTIP_GAP;
    }

    if (position === "left") {
      left = target.left - tooltipRect.width - TOOLTIP_GAP;
      top = target.top + target.height / 2 - tooltipRect.height / 2;
    }

    if (position === "right") {
      left = target.left + target.width + TOOLTIP_GAP;
      top = target.top + target.height / 2 - tooltipRect.height / 2;
    }

    const maxLeft = window.scrollX + window.innerWidth - tooltipRect.width - VIEWPORT_MARGIN;
    const maxTop = window.scrollY + window.innerHeight - tooltipRect.height - VIEWPORT_MARGIN;
    const minLeft = window.scrollX + VIEWPORT_MARGIN;
    const minTop = window.scrollY + VIEWPORT_MARGIN;

    const clampedLeft = Math.max(minLeft, Math.min(left, maxLeft));
    const clampedTop = Math.max(minTop, Math.min(top, maxTop));

    this.tooltipElement.style.left = `${clampedLeft}px`;
    this.tooltipElement.style.top = `${clampedTop}px`;
  }

  private ensureMounted(): void {
    if (!document.body.contains(this.blockerElement)) {
      document.body.append(this.blockerElement);
    }
    if (!document.body.contains(this.spotlightElement)) {
      document.body.append(this.spotlightElement);
    }
    if (!document.body.contains(this.tooltipElement)) {
      document.body.append(this.tooltipElement);
    }
  }

  private bindWindowListeners(): void {
    window.addEventListener("resize", this.resizeHandler);
    window.addEventListener("scroll", this.scrollHandler, { passive: true });
  }

  private unbindWindowListeners(): void {
    window.removeEventListener("resize", this.resizeHandler);
    window.removeEventListener("scroll", this.scrollHandler);
  }

  private isCompleted(): boolean {
    try {
      return window.localStorage.getItem(this.storageKey) === "true";
    } catch {
      return false;
    }
  }

  private markCompleted(): void {
    try {
      window.localStorage.setItem(this.storageKey, "true");
    } catch {
      // noop
    }
  }

  private completeTutorial(): void {
    this.markCompleted();
    this.stop(false);
  }
}

export function useGuidedTutorial(options?: GuidedTutorialOptions): GuidedTutorialController {
  return new GuidedTutorial(options);
}
