import CampaignOutlinedIcon from '@mui/icons-material/CampaignOutlined'
import TrendingUpOutlinedIcon from '@mui/icons-material/TrendingUpOutlined'
import CodeOutlinedIcon from '@mui/icons-material/CodeOutlined'
import BugReportOutlinedIcon from '@mui/icons-material/BugReportOutlined'
import DesignServicesOutlinedIcon from '@mui/icons-material/DesignServicesOutlined'
import MyLeads from '../../Pages/DepartmentManagement/Sale/MyLeads'
import FollowUps from '../../Pages/DepartmentManagement/Sale/FollowUps'
import Customers from '../../Pages/DepartmentManagement/Sale/Customers'
import Opportunities from '../../Pages/DepartmentManagement/Sale/Opportunities'
import Quotations from '../../Pages/DepartmentManagement/Sale/Quotations'
import Meetings from '../../Pages/DepartmentManagement/Sale/Meetings'
import SalesPipeline from '../../Pages/DepartmentManagement/Sale/SalesPipeline'
import Targets from '../../Pages/DepartmentManagement/Sale/Targets'
//marketting
import Campaigns from '../../Pages/DepartmentManagement/Marketing/Campaigns'
import SEO from '../../Pages/DepartmentManagement/Marketing/SEO'
import SocialMedia from '../../Pages/DepartmentManagement/Marketing/SocialMedia'
import Content from '../../Pages/DepartmentManagement/Marketing/Content'
import ContentCalendar from '../../Pages/DepartmentManagement/Marketing/ContentCalendar'
import PaidAds from '../../Pages/DepartmentManagement/Marketing/PaidAds'
import EmailMarketing from '../../Pages/DepartmentManagement/Marketing/EmailMarketing'
//developer
import Projects from '../../Pages/DepartmentManagement/Developer/Projects'
import Sprints from '../../Pages/DepartmentManagement/Developer/Sprints'
import MyTasks from '../../Pages/DepartmentManagement/Developer/MyTasks'
import Bugs from '../../Pages/DepartmentManagement/Developer/Bugs'
import GitCode from '../../Pages/DepartmentManagement/Developer/GitCode'
import PullRequests from '../../Pages/DepartmentManagement/Developer/PullRequests'
import CodeReviews from '../../Pages/DepartmentManagement/Developer/CodeReviews'
import Documentation from '../../Pages/DepartmentManagement/Developer/Documentation'
//tester
import ProjectsTest from '../../Pages/DepartmentManagement/Tester/Projects'
import TestCases from '../../Pages/DepartmentManagement/Tester/TestCases'
import TestSuites from '../../Pages/DepartmentManagement/Tester/TestSuites'
import TestExecution from '../../Pages/DepartmentManagement/Tester/TestExecution'
import BugsTest from '../../Pages/DepartmentManagement/Tester/Bugs'
import Regression from '../../Pages/DepartmentManagement/Tester/Regression'
import TestReports from '../../Pages/DepartmentManagement/Tester/TestReports'
import Releases from '../../Pages/DepartmentManagement/Tester/Releases'

//designer
import DesignerProjects from '../../Pages/DepartmentManagement/Designer/DesignerProjects'
import DesignTasks from '../../Pages/DepartmentManagement/Designer/DesignTasks'
import DesignFiles from '../../Pages/DepartmentManagement/Designer/DesignFiles'
import UIUX from '../../Pages/DepartmentManagement/Designer/UIUX'
import ClientFeedback from '../../Pages/DepartmentManagement/Designer/ClientFeedback'
import Approvals from '../../Pages/DepartmentManagement/Designer/Approvals'
import Revisions from '../../Pages/DepartmentManagement/Designer/Revisions'
export const departmentModules = {
  sales: {
    items: [
      ['My leads', TrendingUpOutlinedIcon, '/my-leads', MyLeads],
      ['Follow-ups', TrendingUpOutlinedIcon, '/follow-ups', FollowUps],
      ['Opportunities', TrendingUpOutlinedIcon, '/opportunities', Opportunities],
      ['Quotations', TrendingUpOutlinedIcon, '/quotations', Quotations],
      ['Customers', TrendingUpOutlinedIcon, '/customers', Customers],
      ['Meetings', TrendingUpOutlinedIcon, '/meetings', Meetings],
      ['Sales pipeline', TrendingUpOutlinedIcon, '/sales-pipeline', SalesPipeline],
      ['Targets', TrendingUpOutlinedIcon, '/targets', Targets],
    ],
  },

  marketing: {
    items: [
      ['Campaigns', CampaignOutlinedIcon, '/campaigns', Campaigns],
      ['SEO', CampaignOutlinedIcon, '/seo', SEO],
      ['Social media', CampaignOutlinedIcon, '/social-media', SocialMedia],
      ['Content', CampaignOutlinedIcon, '/content', Content],
      ['Content calendar', CampaignOutlinedIcon, '/content-calendar', ContentCalendar],
      ['Paid ads', CampaignOutlinedIcon, '/paid-ads', PaidAds],
      ['Email marketing', CampaignOutlinedIcon, '/email-marketing', EmailMarketing],
    ],
  },

  developer: {
    items: [
      ['Projects', CodeOutlinedIcon, '/projects', Projects],
      ['Sprints', CodeOutlinedIcon, '/sprints', Sprints],
      ['My tasks', CodeOutlinedIcon, '/my-tasks', MyTasks],
      ['Bugs', BugReportOutlinedIcon, '/bugs', Bugs],
      ['Git / code', CodeOutlinedIcon, '/git-code', GitCode],
      ['Pull requests', CodeOutlinedIcon, '/pull-requests', PullRequests],
      ['Code reviews', CodeOutlinedIcon, '/code-reviews', CodeReviews],
      ['Documentation', CodeOutlinedIcon, '/documentation', Documentation],
    ],
  },

  tester: {
    items: [
      ['Projects', BugReportOutlinedIcon, '/projects', ProjectsTest],
      ['Test cases', BugReportOutlinedIcon, '/test-cases',TestCases],
      ['Test suites', BugReportOutlinedIcon, '/test-suites', TestSuites],
      ['Test execution', BugReportOutlinedIcon, '/test-execution', TestExecution],
      ['Bugs', BugReportOutlinedIcon, '/bugs', BugsTest],
      ['Regression', BugReportOutlinedIcon, '/regression', Regression],
      ['Test reports', BugReportOutlinedIcon, '/test-reports', TestReports],
      ['Releases', BugReportOutlinedIcon, '/releases', Releases],
    ],
  },

  designer: {
    items: [
      ['Projects', DesignServicesOutlinedIcon, '/projects',DesignerProjects],
      ['Design tasks', DesignServicesOutlinedIcon, '/design-tasks', DesignTasks],
      ['Design files', DesignServicesOutlinedIcon, '/design-files', DesignFiles],
      ['UI / UX', DesignServicesOutlinedIcon, '/ui-ux', UIUX],
      ['Client feedback', DesignServicesOutlinedIcon, '/client-feedback', ClientFeedback],
      ['Approvals', DesignServicesOutlinedIcon, '/approvals', Approvals],
      ['Revisions', DesignServicesOutlinedIcon, '/revisions', Revisions],
    ],
  },
}