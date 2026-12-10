import AdminAnalyticsEmptyPage from "@/states/empty/adminanalyticsemptypage";
import AdminAuditEmptyPage from "@/states/empty/adminauditemptypage";
import AdminCampaignEmptyPage from "@/states/empty/admincampaignemptypage";
import AdminCollaborationEmptyPage from "@/states/empty/admincollaborationemptypage";
import AdminDisputesEmptyPage from "@/states/empty/admindisputesemptypage";
import AdminFinancesEmptyPage from "@/states/empty/adminfinancesemptypage";
import AdminUsersEmptyPage from "@/states/empty/adminusersemptypage";
import AdminVerificationEmptyPage from "@/states/empty/adminverificationemptypage";
import AdminWorkspaceEmptyState from "@/states/empty/adminworkspace";

export default function page() {
  return (
    <div>
      <AdminWorkspaceEmptyState />
      <AdminUsersEmptyPage />
      <AdminCampaignEmptyPage />
      <AdminCollaborationEmptyPage />
      <AdminVerificationEmptyPage />
      <AdminFinancesEmptyPage />
      <AdminDisputesEmptyPage />
      <AdminAnalyticsEmptyPage/>
      <AdminAuditEmptyPage/>
    </div>
  );
}
