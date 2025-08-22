
import { UserProfile } from "@clerk/nextjs";
import { CrowdWiseLogo } from "@/components/icons";

const AccountPage = () => (
  <div className="flex flex-col items-center justify-center min-h-screen bg-muted/40">
     <a href="/dashboard" className="flex items-center gap-2 text-lg font-semibold md:text-base mb-8">
        <CrowdWiseLogo className="h-6 w-6" />
        <span>CrowdWise</span>
    </a>
    <UserProfile path="/account" />
  </div>
);

export default AccountPage;
