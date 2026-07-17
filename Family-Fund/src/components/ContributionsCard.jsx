function ContributionCards() {
  return (
    <div className="bg-card-bg flex min-h-40 w-full flex-col gap-6 rounded-2xl p-6">
      {/*Top row */}
      <div className="flex items-end justify-between">
        {/*left side */}
        <div className="flex flex-col">
          <p className="text-xs text-gray-400">TOTAL RAISED</p>
          <p className="mt-1 max-w-50 text-4xl font-bold text-white">
            Ksh. 28,000
          </p>
        </div>

        {/*Right side */}
        <div className="flex flex-col text-right">
          <p className="text-xs font-semibold text-gray-400">GOAL</p>
          <p className="text-xl font-bold text-white">Ksh. 50,000</p>
        </div>
      </div>
    </div>
  );
}

export default ContributionCards;
