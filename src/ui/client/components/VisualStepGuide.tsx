import { useEffect, useState, type ReactNode } from "react";
import { Button } from "@/components/ui/button-clean";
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
  readonly open?: boolean;
  readonly onOpenChange?: (open: boolean) => void;
  readonly headerAction?: ReactNode;
  readonly topControls?: ReactNode;
  readonly steps: ReadonlyArray<GuideStepItem>;
  readonly footer?: ReactNode;
}

function BookGuideIcon() {
  return (
    <svg width="15" height="15" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="1.9" strokeLinecap="round" strokeLinejoin="round" aria-hidden="true">
      <path d="M4 19.5v-15A2.5 2.5 0 0 1 6.5 2H19a1 1 0 0 1 1 1v18a1 1 0 0 1-1 1H6.5a1 1 0 0 1 0-5H20" />
    </svg>
  );
}

export function VisualStepGuide({
  locale,
  title,
  description,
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

  if (!open) {
    return (
      <div className="reins-guide-bar">
        <div className="reins-guide-bar-left">
          <span className="reins-guide-bar-icon">
            <BookGuideIcon />
          </span>
          <div style={{ minWidth: 0 }}>
            <div className="reins-guide-bar-title">{title}</div>
            <div className="reins-guide-bar-hint">{t.collapsedHint}</div>
          </div>
        </div>
        {onOpenChange && (
          <Button variant="secondary" size="sm" onClick={() => onOpenChange(true)}>
            {t.expandBtn}
          </Button>
        )}
      </div>
    );
  }

  const displayWidth = imgNaturalWidth
    ? imgNaturalWidth >= 1400
      ? Math.min(920, Math.round(imgNaturalWidth / 2.6))
      : Math.min(680, Math.round(imgNaturalWidth / 1.55))
    : undefined;

  return (
    <Card>
      <CardHeader
        title={title}
        titleAs="h2"
        description={description}
        action={
          <div className="reins-row">
            {headerAction}
            {onOpenChange && (
              <Button variant="ghost" size="sm" onClick={() => onOpenChange(false)}>
                {t.collapseBtn}
              </Button>
            )}
          </div>
        }
      >
        {topControls}
      </CardHeader>
      <CardContent>
        <div className="reins-stack">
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
      </CardContent>
      {footer}
    </Card>
  );
}
