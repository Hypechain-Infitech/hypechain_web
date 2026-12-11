import ApiErrorPage from "@/states/errors/apierror";
import AuthErrorPage from "@/states/errors/autherror";
import DatabaseErrorPage from "@/states/errors/databaseerror";
import NetworkErrorPage from "@/states/errors/networkerror";
import UnauthorizedActionPage from "@/states/errors/unauthorizedaction";
import MaintenancePage from "../maintenance/page";
import ApplicationCrashPage from "@/states/errors/applicationcrash";

export default function page() {
  return (
    <div>
      <MaintenancePage />
      <ApplicationCrashPage />
      <ApiErrorPage />
      <AuthErrorPage />
      <UnauthorizedActionPage />
      <NetworkErrorPage />
      <DatabaseErrorPage />
    </div>
  );
}
