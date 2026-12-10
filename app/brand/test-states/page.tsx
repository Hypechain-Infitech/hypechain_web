import BrandAnalyticsEmptyPage from "@/states/empty/brandanalyticsemptypage";
import BrandApplicationEmptyPage from "@/states/empty/brandapplicationemptypage";
import BrandCampaignEmptyPage from "@/states/empty/brandcampaignemptypage";
import BrandCollaborationEmptyPage from "@/states/empty/brandcollaborationemptypage";
import BrandCreatorEmptyPage from "@/states/empty/brandcreatoremptypage";
import BrandFinanceEmptyPage from "@/states/empty/brandfinanceemptypage";
import BrandInivitationEmptyPage from "@/states/empty/brandinivitationemptypage";
import BrandMyStoreEmptyPage from "@/states/empty/brandmystoreemptypage";
import BrandStoreAnalyticEmptyPage from "@/states/empty/brandstoreanalyticemptypage";
import BrandStorePreviewEmptyPage from "@/states/empty/BrandStorePreviewEmptyPage";
import BrandWorkspaceEmptyState from "@/states/empty/brandworkspace";
import CreatorStudioEmptyPage from "@/states/empty/creatorstudioemptypage";

export default function page() {
  return (
    <div>
      <BrandWorkspaceEmptyState />
      <BrandCampaignEmptyPage />
      <BrandCreatorEmptyPage />
      <BrandStoreAnalyticEmptyPage />
      <BrandMyStoreEmptyPage />
      <BrandStorePreviewEmptyPage />
      <BrandApplicationEmptyPage />
      <BrandInivitationEmptyPage />
      <BrandCollaborationEmptyPage />
      <CreatorStudioEmptyPage />
      <BrandFinanceEmptyPage />
      <BrandAnalyticsEmptyPage />
    </div>
  );
}
