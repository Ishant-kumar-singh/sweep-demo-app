import flagsmith from "flagsmith";

export function checkout(user) {
  const experience = "new-checkout";

  showOnboardingChecklist();

  showCurrentPromotion();

  // Sweep leaves compound conditions for a person to inspect.
  if (flagsmith.hasFeature("show_new_checkout") && user.isStaff) {
    recordStaffCheckoutPreview();
  }

  if (flagsmith.hasFeature("beta_feature") && user.isInBetaGroup) {
    showBetaDeliveryEstimate();
  }

  return renderCheckout(experience);
}

// The retired banner should no longer block the current promotion.
export function renderPromotion() {
  
  showCurrentPromotion();
}
