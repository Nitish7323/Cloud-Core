const VerificationBanner = ({ verified }) => {
  if (verified) {
    return (
      <div className="mb-6 rounded-xl border border-green-200 bg-green-50 p-6">
        <div className="flex items-start gap-4">
          <div className="flex h-10 w-10 items-center justify-center rounded-full bg-green-100">
            <span className="text-xl text-green-600">✓</span>
          </div>

          <div>
            <h2 className="text-lg font-bold text-green-800">
              Order Approved & Ready for Deployment
            </h2>

            <p className="mt-1 text-sm text-green-700">
              Your submitted information has been verified. You can now deploy
              your infrastructure.
            </p>
          </div>
        </div>
      </div>
    );
  }

  return (
    <div className="mb-6 rounded-xl border border-orange-200 bg-orange-50 p-6">
      <div className="flex items-start gap-4">
        <div className="flex h-10 w-10 items-center justify-center rounded-full bg-orange-100">
          <span className="text-xl text-orange-600">!</span>
        </div>

        <div>
          <h2 className="text-lg font-bold text-orange-800">
            Action Required: Additional Information Needed
          </h2>

          <p className="mt-1 text-sm text-orange-700">
            Our compliance team requires additional verification before
            deployment can continue.
          </p>
        </div>
      </div>
    </div>
  );
};

export default VerificationBanner;