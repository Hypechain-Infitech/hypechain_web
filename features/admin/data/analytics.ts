// Example figures from the admin analytics design; monthly bar heights are illustrative.
export const adminAnalytics = {
  metrics: [
    { label: "New users", value: "974", detail: "+8.2% vs previous 30 days", positive: true },
    { label: "Monthly active users", value: "8,420", detail: "65.6% of registered accounts", positive: false },
    { label: "Campaign completion", value: "94.2%", detail: "+2.1 points vs previous month", positive: true },
    { label: "Platform revenue", value: "$48,620", detail: "+12.6% vs previous 30 days", positive: true },
  ],
  acquisition: [{ month: "Jun", height: 43 }, { month: "Jul", height: 51 }, { month: "Aug", height: 58 }, { month: "Sep", height: 65 }, { month: "Oct", height: 75 }, { month: "Nov", height: 81 }],
  accounts: [{ label: "Creators", count: "10,420", share: "81.2%", percent: 81.2 }, { label: "Brands", count: "2,408", share: "18.7%", percent: 18.7 }, { label: "Administrators", count: "12", share: "0.1%", percent: 0.1 }],
  conversion: [{ label: "Applications submitted", count: "4,820", share: "100%" }, { label: "Applications accepted", count: "2,216", share: "46.0%" }, { label: "Collaborations completed", count: "2,087", share: "43.3%" }],
  categories: [{ name: "Lifestyle", gmv: "$170,170", share: "35%" }, { name: "Beauty & skincare", gmv: "$136,136", share: "28%" }, { name: "Fitness & wellness", gmv: "$106,964", share: "22%" }, { name: "Other", gmv: "$72,930", share: "15%" }],
};
