import { useEffect, useState, type ReactNode } from "react";
import { Card, CardContent, CardHeader } from "@/components/ui/card-clean";
import { Dialog } from "@/components/ui/dialog-clean";
import { SegmentedControl } from "@/components/ui/segmented-control-clean";
import { UI_TEXT, type Locale } from "../i18n";

export interface GuideStepItem {
  readonly id: string;
  readonly label: string;
  readonly cue: ReactNode;
  readonly imageSrc?: string;
  readonly imageAlt?: string;
  readonly action?: ReactNode;
}

export interface VisualStepGuideProps {
  readonly locale: Locale;
  readonly title: string;
  readonly description?: string;
  readonly asModal?: boolean;
  readonly open?: boolean;
  readonly onOpenChange?: (open: boolean) => void;
  readonly headerAction?: ReactNode;
  readonly topControls?: ReactNode;
  readonly steps: ReadonlyArray<GuideStepItem>;
  readonly footer?: ReactNode;
}

export function VisualStepGuide({
  locale,
  title,
  description,
  asModal = false,
  open = true,
  onOpenChange,
  headerAction,
  topControls,
  steps,
  footer,
}: VisualStepGuideProps) {
  const [stepId, setStepId] = useState<string>(steps[0]?.id ?? "");
  const [zoomOpen, setZoomOpen] = useState(false);
  const [imgNaturalWidth, setImgNaturalWidth] = useState<number | null>(null);
  const t = UI_TEXT[locale].guide;

  useEffect(() => {
    if (!steps.some((s) => s.id === stepId) && steps[0]) {
      setStepId(steps[0].id);
    }
  }, [steps, stepId]);

  const active = steps.find((s) => s.id === stepId) ?? steps[0];

  useEffect(() => {
    setImgNaturalWidth(null);
  }, [active?.imageSrc]);

  if (!active) return null;

  const displayWidth = imgNaturalWidth
    ? imgNaturalWidth >= 1400
      ? Math.min(860, Math.round(imgNaturalWidth / 2.6))
      : Math.min(640, Math.round(imgNaturalWidth / 1.55))
    : undefined;

  const innerBody = (
    <div className="reins-stack">
      {(topControls || headerAction) && (
        <div className="reins-row" style={{ justifyContent: "space-between" }}>
          {topControls}
          {headerAction}
        </div>
      )}

      {steps.length > 1 && (
        <SegmentedControl
          aria-label={`${title} ${t.switchAria}`}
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

      {active.imageSrc && (
        <>
          <button
            type="button"
            className="reins-shot-btn"
            onClick={() => setZoomOpen(true)}
            aria-label={`${t.zoomAria}${active.imageAlt || active.label}`}
          >
            <img
              className="reins-shot-img"
              src={active.imageSrc}
              alt={active.imageAlt || active.label}
              onLoad={(e) => setImgNaturalWidth(e.currentTarget.naturalWidth)}
              style={displayWidth ? { width: `${displayWidth}px` } : undefined}
            />
            <span className="reins-shot-zoom-hint">{t.zoomHint}</span>
          </button>

          <Dialog
            open={zoomOpen}
            onOpenChange={setZoomOpen}
            width="min(92vw, 1020px)"
            title={active.label}
            description={typeof active.cue === "string" ? active.cue : active.imageAlt}
          >
            <img
              className="reins-shot-full"
              src={active.imageSrc}
              alt={active.imageAlt || active.label}
            />
          </Dialog>
        </>
      )}
    </div>
  );

  if (asModal) {
    return (
      <Dialog
        open={open}
        onOpenChange={(next) => onOpenChange?.(next)}
        width="min(92vw, 900px)"
        title={title}
        description={description}
      >
        {innerBody}
      </Dialog>
    );
  }

  return (
    <Card>
      <CardHeader title={title} titleAs="h2" description={description} action={headerAction}>
        {topControls}
      </CardHeader>
      <CardContent>{innerBody}</CardContent>
      {footer}
    </Card>
  );
}
