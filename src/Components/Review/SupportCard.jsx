const SupportCard = () => {
  return (
    <div className="rounded-xl border border-gray-200 bg-blue-50 p-6">

      <h2 className="text-lg font-bold text-gray-900">
        Need Help?
      </h2>

      <p className="mt-2 text-sm leading-6 text-gray-600">
        Our support team is available 24/7 to assist you with your
        deployment, billing, or infrastructure questions.
      </p>

      <button
        className="mt-5 w-full rounded-lg border border-blue-600 py-3 font-semibold text-blue-600 transition hover:bg-blue-600 hover:text-white"
      >
        Contact Support
      </button>

    </div>
  );
};

export default SupportCard;