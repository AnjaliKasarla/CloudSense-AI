const API_URL = "https://cloudsense-backend-production.up.railway.app";


// =========================
// COST DATA
// =========================
export async function getCostData() {

  const response = await fetch(`${API_URL}/cost-data`);

  if (!response.ok) {
    throw new Error("Failed to fetch cost data");
  }

  const data = await response.json();

  return {
    totals: {
      aws: data.aws_cost || 0,
      azure: 0,
    },

    monthly: [
      {
        month: "May",
        aws: data.aws_cost || 0,
        azure: 0,
      },
    ],

    breakdown: [
      {
        name: "EC2",
        value: data.resources?.length || 0,
      },
    ],

    resources: data.resources || [],
  };
}


// =========================
// OPTIMIZATION ENGINE
// =========================
export async function optimize() {

  const response = await fetch(`${API_URL}/optimize`);

  if (!response.ok) {
    throw new Error("Failed to fetch optimization data");
  }

  const data = await response.json();

  return data.map((item: any) => ({
    resource: item.resource,
    issue: item.issue,
    savings: item.saving,
    type: item.type || "AWS",
  }));
}