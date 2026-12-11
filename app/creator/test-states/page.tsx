import CreatorAnalyticsEmptyPage from "@/states/empty/creatoranalyticspage";
import CreatorCollaborationEmptyPage from "@/states/empty/creatorcollaborationemptypage";
import CreatorCommissionEmptyPage from "@/states/empty/creatorcommissionemptypage";
import CreatorDiscoverPageEmptyState from "@/states/empty/creatordiscoverpage";
import CreatorEarningEmptyPage from "@/states/empty/creatorearningemptypage";
import CreatorHypeTagEmptyPage from "@/states/empty/creatorhypetag";
import CreatorInvitationEmptyPage from "@/states/empty/creatorinvitationemptypage";
import CreatorStudioEmptyPage from "@/states/empty/creatorstudioemptypage";
import CreatorWorkspaceEmptyState from "@/states/empty/creatorworkspace";
import MyStoreEmptyPage from "@/states/empty/mystoreemptypage";
import ShopPreviewEmptyPage from "@/states/empty/shoppreviewemptypage";
import LoadingDataErrorPage from "@/states/errors/loadingdataerror";
import ClosedApplicationWarningPage from "@/states/warning/closedapplicationpage";
import CollaborationEndedWarningPage from "@/states/warning/collaborationended";
import ExpiredOfferWarningPage from "@/states/warning/expiredofferpage";

export default function page() {
  return (
    <div>
      <CreatorWorkspaceEmptyState/>
      <CreatorDiscoverPageEmptyState/>
      <ClosedApplicationWarningPage />
      <MyStoreEmptyPage />
      <ShopPreviewEmptyPage/>
      <CreatorInvitationEmptyPage />
      <ExpiredOfferWarningPage />
      <CreatorCollaborationEmptyPage />
      <CollaborationEndedWarningPage />
      <CreatorStudioEmptyPage />
      <CreatorAnalyticsEmptyPage />
      <CreatorEarningEmptyPage />
      <CreatorCommissionEmptyPage />
      <CreatorHypeTagEmptyPage />
      <LoadingDataErrorPage />
    </div>
  );
}
