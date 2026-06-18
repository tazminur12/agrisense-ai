"use client";

import { useCallback, useEffect, useMemo, useState } from "react";
import { useRouter } from "next/navigation";
import { ArrowLeft, X } from "lucide-react";
import { LanguageToggle } from "@/components/layout/LanguageToggle";
import { Button } from "@/components/ui/button";
import { Card, CardContent } from "@/components/ui/card";
import { OnboardingCompleteStep } from "@/components/onboarding/OnboardingCompleteStep";
import { OnboardingFarmStep } from "@/components/onboarding/OnboardingFarmStep";
import { OnboardingNotificationsStep } from "@/components/onboarding/OnboardingNotificationsStep";
import { OnboardingProgress } from "@/components/onboarding/OnboardingProgress";
import { OnboardingRoleStep } from "@/components/onboarding/OnboardingRoleStep";
import { OnboardingSkipDialog } from "@/components/onboarding/OnboardingSkipDialog";
import { OnboardingWelcomeStep } from "@/components/onboarding/OnboardingWelcomeStep";
import {
  getOnboardingStatus,
  getWizardSteps,
  readPendingOnboarding,
  saveOnboardingProfile,
  skipOnboarding,
  type OnboardingFarmData,
  type OnboardingNotificationPrefs,
  type WizardStep,
} from "@/lib/onboarding";
import { useLanguage } from "@/hooks/useLanguage";
import { cn } from "@/lib/utils";
import type { UserRole } from "@/types";
import { toast } from "sonner";

const defaultFarm: OnboardingFarmData = {
  name: "",
  location: "",
  landSize: 0,
  landUnit: "bigha",
  skipped: false,
};

const defaultNotifications: OnboardingNotificationPrefs = {
  fertilizerIrrigation: true,
  weatherAlerts: true,
  marketPrices: true,
};

export function OnboardingWizard() {
  const router = useRouter();
  const { t } = useLanguage();

  const [mounted, setMounted] = useState(false);
  const [currentStep, setCurrentStep] = useState<WizardStep>("welcome");
  const [slideDirection, setSlideDirection] = useState<"forward" | "back">("forward");
  const [completedSteps, setCompletedSteps] = useState<WizardStep[]>([]);
  const [skipDialogOpen, setSkipDialogOpen] = useState(false);
  const [isSaving, setIsSaving] = useState(false);

  const [fullName, setFullName] = useState("");
  const [email, setEmail] = useState("");
  const [phone, setPhone] = useState("");
  const [role, setRole] = useState<UserRole | undefined>();
  const [farm, setFarm] = useState<OnboardingFarmData>(defaultFarm);
  const [notifications, setNotifications] =
    useState<OnboardingNotificationPrefs>(defaultNotifications);

  const stepOrder = useMemo(() => getWizardSteps(role), [role]);

  useEffect(() => {
    setMounted(true);
    if (getOnboardingStatus() === "complete") {
      router.replace("/dashboard");
      return;
    }
    const pending = readPendingOnboarding();
    if (pending) {
      setFullName(pending.fullName);
      setEmail(pending.email);
      setPhone(pending.phone);
      setRole(pending.role);
    }
  }, [router]);

  const goToStep = useCallback(
    (step: WizardStep, direction: "forward" | "back" = "forward") => {
      setSlideDirection(direction);
      setCurrentStep(step);
    },
    []
  );

  const markComplete = useCallback((step: WizardStep) => {
    setCompletedSteps((prev) => (prev.includes(step) ? prev : [...prev, step]));
  }, []);

  const goNext = useCallback(() => {
    const index = stepOrder.indexOf(currentStep);
    if (index < stepOrder.length - 1) {
      markComplete(currentStep);
      goToStep(stepOrder[index + 1], "forward");
    }
  }, [currentStep, stepOrder, goToStep, markComplete]);

  const goBack = useCallback(() => {
    const index = stepOrder.indexOf(currentStep);
    if (index > 0) {
      goToStep(stepOrder[index - 1], "back");
    }
  }, [currentStep, stepOrder, goToStep]);

  const handleRoleChange = (newRole: UserRole) => {
    setRole(newRole);
    if (newRole === "buyer" && currentStep === "farm") {
      goToStep("notifications", "forward");
    }
  };

  const handleFarmSkip = () => {
    setFarm((f) => ({ ...f, skipped: true }));
    markComplete("farm");
    goToStep("notifications", "forward");
  };

  const handleFinish = async () => {
    if (!role) return;
    setIsSaving(true);
    try {
      await saveOnboardingProfile({
        fullName,
        email,
        phone,
        role,
        notifications,
        farm: role === "buyer" || farm.skipped ? null : farm,
        completedAt: new Date().toISOString(),
      });
      markComplete("notifications");
      goToStep("complete", "forward");
    } catch {
      toast.error(t("onboarding.saveFailed"));
    } finally {
      setIsSaving(false);
    }
  };

  const handleSkipConfirm = () => {
    skipOnboarding();
    setSkipDialogOpen(false);
    router.push("/dashboard");
  };

  const showBack =
    currentStep !== "welcome" && currentStep !== "complete";

  if (!mounted) {
    return (
      <div className="flex min-h-screen items-center justify-center bg-krishi-rice dark:bg-krishi-dark-bg">
        <div className="h-8 w-8 animate-pulse rounded-full bg-krishi-mist dark:bg-krishi-dark-border" />
      </div>
    );
  }

  return (
    <div className="relative flex min-h-screen flex-col bg-krishi-rice dark:bg-krishi-dark-bg">
      <div
        className="pointer-events-none absolute inset-0 bg-[radial-gradient(ellipse_at_top_right,_var(--tw-gradient-stops))] from-krishi-sun/10 via-transparent to-transparent"
        aria-hidden
      />

      <header className="relative z-10 space-y-4 px-4 py-4 sm:px-6">
        <div className="flex items-center justify-between">
          <div className="w-10">
            {showBack ? (
              <Button
                type="button"
                variant="ghost"
                size="icon"
                className="h-10 w-10 text-krishi-ink/60 hover:text-krishi-ink dark:text-krishi-dark-text/60"
                onClick={goBack}
                aria-label={t("onboarding.back")}
              >
                <ArrowLeft className="h-5 w-5" />
              </Button>
            ) : null}
          </div>

          <LanguageToggle />

          <div className="w-10">
            {currentStep !== "complete" ? (
              <Button
                type="button"
                variant="ghost"
                size="icon"
                className="h-10 w-10 text-krishi-ink/60 hover:text-krishi-ink dark:text-krishi-dark-text/60"
                onClick={() => setSkipDialogOpen(true)}
                aria-label={t("onboarding.closeWizard")}
              >
                <X className="h-5 w-5" />
              </Button>
            ) : null}
          </div>
        </div>

        {currentStep !== "complete" && (
          <OnboardingProgress
            currentStep={currentStep}
            role={role}
            completedSteps={completedSteps}
            onStepClick={(step) => goToStep(step, "back")}
          />
        )}
      </header>

      <main className="relative z-10 flex flex-1 items-center justify-center px-4 pb-8 sm:px-6">
        <Card className="w-full max-w-lg border-krishi-mist shadow-sm dark:border-krishi-dark-border">
          <CardContent className="p-6 sm:p-8">
            <div
              key={currentStep}
              className={cn(
                "motion-safe:animate-in motion-safe:duration-300",
                slideDirection === "forward"
                  ? "motion-safe:slide-in-from-right-4 motion-safe:fade-in"
                  : "motion-safe:slide-in-from-left-4 motion-safe:fade-in"
              )}
            >
              {currentStep === "welcome" && (
                <OnboardingWelcomeStep
                  userName={fullName}
                  onContinue={() => {
                    markComplete("welcome");
                    goNext();
                  }}
                />
              )}

              {currentStep === "role" && (
                <OnboardingRoleStep
                  value={role}
                  onChange={handleRoleChange}
                  onNext={goNext}
                />
              )}

              {currentStep === "farm" && role !== "buyer" && (
                <OnboardingFarmStep
                  value={farm}
                  onChange={setFarm}
                  onNext={goNext}
                  onSkip={handleFarmSkip}
                />
              )}

              {currentStep === "notifications" && (
                <OnboardingNotificationsStep
                  value={notifications}
                  onChange={setNotifications}
                  onFinish={handleFinish}
                  isSaving={isSaving}
                />
              )}

              {currentStep === "complete" && (
                <OnboardingCompleteStep
                  onGoToDashboard={() => router.push("/dashboard")}
                />
              )}
            </div>
          </CardContent>
        </Card>
      </main>

      <OnboardingSkipDialog
        open={skipDialogOpen}
        onOpenChange={setSkipDialogOpen}
        onConfirm={handleSkipConfirm}
      />
    </div>
  );
}
