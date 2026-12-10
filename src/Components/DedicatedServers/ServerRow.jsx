import { useNavigate } from "react-router-dom";
import { useDispatch } from "react-redux";
import { setCurrentConfiguration } from "../../Utils/configurationSlice";

const Spec = ({ title, value, dark }) => {
  return (
    <div className="w-44 shrink-0">
      <p
        className={`text-xs font-semibold uppercase tracking-wider ${
          dark ? "text-gray-400" : "text-gray-500"
        }`}
      >
        {title}
      </p>

      <p className="mt-1 text-base font-semibold leading-6">
        {value}
      </p>
    </div>
  );
};

const ServerRow = ({ plan }) => {
  const navigate = useNavigate();
  const dispatch = useDispatch();

  const handleDeploy = () => {
    dispatch(
      setCurrentConfiguration({
        id: plan.id,
        category: "dedicated",

        title: plan.name,
        subtitle: plan.description,

        cpu: plan.cpu,
        ram: Number(plan.ram),
        storage: Number(plan.storage),
        network: Number(plan.network),

        ramtext: plan.ramtext,
        storagetext: plan.storagetext,
        networktext: plan.networktext,

        selectedPrice: plan.price,
        billing: "Monthly",

        quantity: 1,
      })
    );

    navigate("/servers");
  };

  return (
    <div
      className={`rounded-2xl border px-8 py-8 transition-all duration-300 hover:shadow-xl ${
        plan.featured
          ? "bg-[#0F1E38] border-[#0F1E38] text-white"
          : "bg-white border-gray-200 text-gray-900"
      }`}
    >
      <div className="flex items-center">
        <div className="w-64 shrink-0">
          <h3 className="text-3xl font-bold">{plan.name}</h3>

          <p
            className={`mt-2 leading-6 ${
              plan.featured ? "text-gray-300" : "text-gray-600"
            }`}
          >
            {plan.description}
          </p>
        </div>

        <div className="grid flex-1 grid-cols-4 gap-8">
          <Spec
            title="CPU"
            value={plan.cpuLabel}
            dark={plan.featured}
          />

          <Spec
            title="RAM"
            value={plan.ramtext}
            dark={plan.featured}
          />

          <Spec
            title="STORAGE"
            value={plan.storagetext}
            dark={plan.featured}
          />

          <Spec
            title="NETWORK"
            value={plan.networktext}
            dark={plan.featured}
          />
        </div>

        <div className="shrink-0 text-right">
          <h2 className="text-5xl font-bold">
            ${plan.price}
            <span className="text-2xl font-medium">/mo</span>
          </h2>

          <button
            onClick={handleDeploy}
            className="mt-4 rounded-lg bg-blue-600 px-8 py-3 font-semibold text-white hover:bg-blue-700"
          >
            Deploy Server
          </button>
        </div>
      </div>
    </div>
  );
};

export default ServerRow;