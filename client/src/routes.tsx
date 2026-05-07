import { createBrowserRouter } from "react-router";
import HomePage from "./Routes/home_page";
import ErrorPage from "./Routes/error_page";
import TermsPage from "./Routes/legal/terms_page";
import PrivacyPage from "./Routes/legal/privacy_page";
import CookiesPage from "./Routes/legal/cookies_page";
import ProfilePage from "./Routes/profile/profile_page";
import EditProfilePage from "./Routes/profile/edit_profile_page";
import MyJobsPage from "./Routes/profile/my_jobs_page";
import JobsPage from "./Routes/jobs/jobs_page";
import CompaniesPage from "./Routes/companies/companies_page";
import SeafarersPage from "./Routes/seafarers/seafarers_page";
import ShipsPage from "./Routes/ships/ships_page";
import ShipPage from "./Routes/ships/ship_page";
import CreateCompany from "./Routes/companies/create_company";
import CompanyPage from "./Routes/companies/company_page";
import PrivateCompanyJobs from "./Routes/companies/private_company_jobs";
import EditCompany from "./Routes/companies/edit_company";
import JobPage from "./Routes/jobs/job_page";
import EditJob from "./Routes/jobs/edit_job";
import Loader from "./components/loader";
import { rootLoader } from "./loaders/root";
import {
  editProfileLoader,
  profileApplicationsLoader,
  profileContextLoader,
} from "./loaders/profile.loaders";
import {
  companiesLoader,
  companyContextLoader,
  editCompanyLoader,
} from "./loaders/companies.loaders";
import CreateJob from "./Routes/jobs/create_job";
import {
  editJobLoader,
  jobApplicationsLoader,
  jobContextLoader,
  jobsLoader,
} from "./loaders/jobs.loaders";
import AboutPage from "./Routes/about_page";
import MainLayout from "./Routes/main_layout";
import TestPage from "./Routes/test_page";
import ProfileCreator from "./components/profile/profile_creation";
import JobApplications from "./Routes/jobs/applications";
import ShipCreatePage from "./Routes/ships/ship_create_page";
import ShipUpdatePage from "./Routes/ships/ship_update_page";
import { editShipLoader } from "./loaders/ships.loaders";

export const router = createBrowserRouter([
  {
    Component: MainLayout,
    loader: rootLoader,
    // root loader
    hydrateFallbackElement: <Loader />,
    errorElement: <ErrorPage />,
    children: [
      { index: true, Component: HomePage },
      { path: "test", Component: TestPage },

      // PUBLIC ROUTES
      { path: "seafarers", Component: SeafarersPage },
      {
        path: "vessels",
        children: [
          { index: true, Component: ShipsPage },
          {
            path: ":id",
            children: [
              { index: true, Component: ShipPage },
              {
                path: "edit",
                Component: ShipUpdatePage,
                loader: async ({ params }) => editShipLoader(params.id!),
              },
            ],
          },
          { path: "create", Component: ShipCreatePage },
        ],
      },

      // PROFILE
      {
        path: "profile",
        children: [
          {
            path: "create",
            Component: ProfileCreator,
          },
          {
            path: ":profileId",
            loader: async ({ params }) =>
              profileContextLoader(params.profileId!),
            children: [
              { index: true, Component: ProfilePage },
              {
                path: "my-jobs",
                Component: MyJobsPage,
                loader: async ({ params }) =>
                  profileApplicationsLoader(params.profileId!),
              },
              {
                path: "edit",
                Component: EditProfilePage,
                loader: async ({ params }) =>
                  editProfileLoader(params.profileId!),
              },
            ],
          },
        ],
      },

      // COMPANY/EMPLOYER
      {
        path: "companies",
        children: [
          { index: true, Component: CompaniesPage, loader: companiesLoader },
          { path: "create", Component: CreateCompany },
          {
            path: ":companyId",
            loader: async ({ params }) =>
              companyContextLoader(params.companyId!),
            children: [
              { index: true, Component: CompanyPage },
              { path: "jobs", Component: PrivateCompanyJobs },
              {
                path: "edit",
                Component: EditCompany,
                loader: async ({ params }) =>
                  editCompanyLoader(params.companyId!),
              },
            ],
          },
        ],
      },
      {
        path: "jobs",
        children: [
          {
            index: true,
            Component: JobsPage,
            loader: async () => jobsLoader(1, {}),
          },
          { path: "post/:companyId", Component: CreateJob },
          {
            path: ":jobId",
            children: [
              {
                index: true,
                Component: JobPage,
                loader: async ({ params }) => jobContextLoader(params.jobId!),
              },
              {
                path: "edit",
                Component: EditJob,
                loader: async ({ params }) => editJobLoader(params.jobId!),
              },
              {
                path: "applications",
                Component: JobApplications,
                loader: async ({ params }) =>
                  jobApplicationsLoader(params.jobId!, 1),
              },
            ],
          },
        ],
      },

      { path: "about", Component: AboutPage },
      // LEGAL
      { path: "terms", Component: TermsPage },
      { path: "privacy", Component: PrivacyPage },
      { path: "cookies", Component: CookiesPage },
    ],
  },
]);
