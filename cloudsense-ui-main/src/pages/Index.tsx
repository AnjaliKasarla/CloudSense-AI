import { useQuery } from "@tanstack/react-query";
import { getCostData } from "../services/api";

const Index = () => {
  const { data, isLoading, error } = useQuery({
    queryKey: ["cost-data"],
    queryFn: getCostData,
  });

  if (isLoading) {
    return <div className="p-10 text-xl">Loading...</div>;
  }

  if (error) {
    return <div className="p-10 text-red-500">Error loading data</div>;
  }

  return (
    <div className="min-h-screen bg-gray-50 p-10">

      {/* HERO */}
      <div className="text-center mb-16">
        <h1 className="text-6xl font-bold text-black leading-tight">
          AI-Powered{" "}
          <span className="text-blue-500">Multi-Cloud</span>
          <br />
          Cost Optimization
        </h1>

        <p className="mt-6 text-xl text-gray-600 max-w-3xl mx-auto">
          Reduce cloud spend instantly using real AWS billing insights.
        </p>
      </div>

      {/* CARDS */}
      <div className="grid grid-cols-1 md:grid-cols-3 gap-6 max-w-6xl mx-auto">

        <div className="bg-white rounded-3xl shadow p-8 border">
          <p className="text-gray-500 text-lg">AWS Cost</p>
          <h2 className="text-5xl font-bold mt-4">
            ${data?.totals?.aws || 0}
          </h2>
        </div>

        <div className="bg-white rounded-3xl shadow p-8 border">
          <p className="text-gray-500 text-lg">Azure Cost</p>
          <h2 className="text-5xl font-bold mt-4">
            ${data?.totals?.azure || 0}
          </h2>
        </div>

        <div className="bg-white rounded-3xl shadow p-8 border">
          <p className="text-gray-500 text-lg">Savings</p>
          <h2 className="text-5xl font-bold mt-4">$0</h2>
        </div>

      </div>

      {/* LIVE AWS RESOURCES */}
      <div className="max-w-6xl mx-auto mt-16 bg-white rounded-3xl border shadow p-10">

        <h2 className="text-3xl font-bold mb-8">
          Live AWS Resources
        </h2>

        {data?.resources?.length > 0 ? (

          <div className="space-y-4">

            {data.resources.map((resource: any, index: number) => (

              <div
                key={index}
                className="flex items-center justify-between border rounded-2xl p-6 hover:shadow-md transition"
              >

                <div>
                  <h3 className="font-bold text-xl">
                    {resource.instance_id}
                  </h3>

                  <p className="text-gray-500 mt-1">
                    {resource.instance_type}
                  </p>
                </div>

                <div className="text-right">
                  <div className="font-bold text-green-600 text-lg">
                    {resource.state}
                  </div>

                  <div className="text-sm text-gray-500">
                    EC2 Instance
                  </div>
                </div>

              </div>

            ))}

          </div>

        ) : (

          <div className="text-gray-500 text-lg">
            No EC2 instances found in your AWS account.
          </div>

        )}

      </div>

    </div>
  );
};

export default Index;