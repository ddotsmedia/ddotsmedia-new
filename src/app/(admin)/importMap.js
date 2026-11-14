import PublicStatus_5 from "@/payload/components/PublicStatus";
import RecapturePreview_6 from "@/payload/components/RecapturePreview";
import { CollectionCards as CollectionCards_0 } from "@payloadcms/next/rsc";
import AdminDashboard_1 from "@/payload/views/AdminDashboard";
import AdminNav_2 from "@/payload/components/AdminNav";
import { ProjectsCarousel as ProjectsCarousel_3 } from "@/payload/views/AdminDashboardClient";
import { LiveRefresh as LiveRefresh_4 } from "@/payload/views/AdminDashboardClient";

export const importMap = {
  "@payloadcms/next/rsc#CollectionCards": CollectionCards_0,
  "@/payload/views/AdminDashboard#default": AdminDashboard_1,
  "@/payload/components/AdminNav#default": AdminNav_2,
  "@/payload/components/PublicStatus#default": PublicStatus_5,
  "@/payload/components/RecapturePreview#default": RecapturePreview_6,
  "@/payload/views/AdminDashboardClient#ProjectsCarousel": ProjectsCarousel_3,
  "@/payload/views/AdminDashboardClient#LiveRefresh": LiveRefresh_4,
};
