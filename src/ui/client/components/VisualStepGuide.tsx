import { useState, type ReactNode } from "react";
import { Card, CardContent, CardHeader } from "@/components/ui/card-clean";
import { Dialog } from "@/components/ui/dialog-clean";
import { SegmentedControl } from "@/components/ui/segmented-control-clean";

export interface GuideStepItem {
  readonly id: string;
  readonly label: string;
  readonly cue: ReactNode;
  readonly imageSrc: string;
  readonly imageAlt: string;
  readonly action?: ReactNode;
}

export interface VisualStepGuideProps {
  readonly title: string;
  readonly description?: string;
  readonly headerAction?: ReactNode;
  readonly topControls?: ReactNode;
  readonly steps: ReadonlyArray<GuideStepItem>;
  readonly footer?: ReactNode;
}

export function VisualStepGuide({
  title,
  description,
  headerAction,
  topControls,
  steps,
  footer,
}: VisualStepGuideProps) {
  const [stepId, setStepId] = useState<string>(steps[0]?.id ?? "");
  const [zoomOpen, setZoomOpen] = useState(false);

  const active = steps.find((s) => s.id === stepId) ?? steps[0];
  if (!active) return null;

  return (
    <Card>
      <CardHeader title={title} titleAs="h2" description={description} action={headerAction}>
        {topControls}
      </CardHeader>
      <CardContent>
        <div className="reins-stack">
          {steps.length > 1 && (
            <SegmentedControl
              aria-label={`${title} 步骤切换`}
              size="sm"
              value={active.id}
              onChange={setStepId}
              options={steps.map((s, idx) => ({
                value: s.id,
                label: `${idx + 1}. ${s.label}`,
              }))}
            />
          )}

          <div className="reins-guide-cue">
            <span>{active.cue}</span>
            {active.action}
          </div>

          <button
            type="button"
            className="reins-shot-btn"
            onClick={() => setZoomOpen(true)}
            aria-label={`放大查看截图：${active.imageAlt}`}
          >
            <img className="reins-shot-img" src={active.imageSrc} alt={active.imageAlt} />
            <span className="reins-shot-zoom-hint">点击查看大图</span>
          </button>

          <Dialog
            open={zoomOpen}
            onOpenChange={setZoomOpen}
            size="lg"
            title={active.label}
            description={typeof active.cue === "string" ? active.cue : active.imageAlt}
          >
            <img className="reins-shot-full" src={active.imageSrc} alt={active.imageAlt} />
          </Dialog>
        </div>
      </CardContent>
      {footer}
    </Card>
  );
}
